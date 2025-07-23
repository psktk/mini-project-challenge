package loan

import (
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
)

func TestLoanRequest(t *testing.T) {
	var validLoan = LoanRequest{
		FullName:      "John Doe",
		MonthlyIncome: 15000.0,
		LoanAmount:    100000.0,
		LoanPurpose:   "personal",
		Age:           30,
		PhoneNumber:   "0812345678",
		Email:         "john@example.com",
	}

	t.Run("validateRequiredFields: should return error for missing fields", func(t *testing.T) {
		err := LoanRequest{}.validateRequiredFields()

		assert.NotNil(t, err)
		assert.Equal(t, "missing required fields: fullName, monthlyIncome, loanAmount, loanPurpose, age, phoneNumber, email", err.Error())
	})

	t.Run("validateRequiredFields: should pass for all fields present", func(t *testing.T) {
		err := validLoan.validateRequiredFields()

		assert.Nil(t, err)
	})

	t.Run("validateRequiredFields: should return error for some missing required fields", func(t *testing.T) {
		l := validLoan
		l.FullName = ""
		l.LoanPurpose = ""
		l.PhoneNumber = ""
		l.Email = ""
		err := l.validateRequiredFields()

		assert.NotNil(t, err)
		assert.Equal(t, "missing required fields: fullName, loanPurpose, phoneNumber, email", err.Error())
	})

	t.Run("method bind", func(t *testing.T) {
		t.Run("should return error for missing required fields", func(t *testing.T) {
			l := validLoan
			l.FullName = ""
			err := l.bind()
			assert.NotNil(t, err)
			assert.Equal(t, "missing required fields: fullName", err.Error())
		})

		t.Run("should return error for invalid full name", func(t *testing.T) {
			l := validLoan
			l.FullName = "A" // Below minimum length
			err := l.bind()
			assert.NotNil(t, err)
			assert.Equal(t, "Full name must be between 2 and 255 characters", err.Error())
		})

		t.Run("should return error for invalid monthly income", func(t *testing.T) {
			l := validLoan
			l.MonthlyIncome = 4999.99 // Below minimum threshold
			err := l.bind()
			assert.NotNil(t, err)
			assert.EqualError(t, err, "Monthly income must be between 5,000 and 5,000,000")
		})

		t.Run("should return error for invalid loan amount", func(t *testing.T) {
			l := validLoan
			l.LoanAmount = 999.99 // Below minimum threshold
			err := l.bind()
			assert.NotNil(t, err)
			assert.EqualError(t, err, "Loan amount must be between 1,000 and 5,000,000")
		})

		t.Run("should return error for unsupported loan purpose", func(t *testing.T) {
			l := validLoan
			l.LoanPurpose = "vacation" // Unsupported purpose
			err := l.bind()
			assert.NotNil(t, err)
			assert.EqualError(t, err, "Loan purpose must be one of: education, home, car, business, personal")
		})

		t.Run("should return error for invalid age", func(t *testing.T) {
			l := validLoan
			l.Age = -1 // Invalid age
			err := l.bind()
			assert.NotNil(t, err)
			assert.EqualError(t, err, "Age must be a number more than 0")
		})

		t.Run("should return error for invalid phone number", func(t *testing.T) {
			l := validLoan
			l.PhoneNumber = "12345" // Invalid phone number
			err := l.bind()
			assert.NotNil(t, err)
			assert.EqualError(t, err, "Phone number must be 10 digits")
		})

		t.Run("should return error for invalid email", func(t *testing.T) {
			l := validLoan
			l.Email = "invalid-email" // Invalid email format
			err := l.bind()
			assert.NotNil(t, err)
			assert.EqualError(t, err, "Email must be a valid email address")
		})

		t.Run("should return nil for valid request", func(t *testing.T) {
			err := validLoan.bind()
			assert.Nil(t, err)
		})
	})

	t.Run("validate: should return error for invalid monthly income", func(t *testing.T) {
		l := validLoan
		l.MonthlyIncome = 9999.99 // Below minimum threshold
		err := l.validate()

		assert.NotNil(t, err)
		assert.Equal(t, "Monthly income is insufficient", err.Error())
	})

	t.Run("validate: should return error for invalid age", func(t *testing.T) {
		l := validLoan
		l.Age = 18 // Below minimum age
		err := l.validate()

		assert.NotNil(t, err)
		assert.Equal(t, "Age not in range (must be between 20-60)", err.Error())
	})

	t.Run("validate: should return error for unsupported loan purpose", func(t *testing.T) {
		l := validLoan
		l.LoanPurpose = "business" // Unsupported purpose
		err := l.validate()

		assert.NotNil(t, err)
		assert.Equal(t, "Business loans not supported", err.Error())
	})

	t.Run("validate: should return error for loan amount exceeding limit", func(t *testing.T) {
		l := validLoan
		l.LoanAmount = 200000.0 // More than 12 months of income
		err := l.validate()

		assert.NotNil(t, err)
		assert.Equal(t, "Loan amount cannot exceed 12 months of income", err.Error())
	})

	t.Run("validate: should pass for valid request", func(t *testing.T) {
		err := validLoan.validate()

		assert.Nil(t, err)
	})

	t.Run("method result", func(t *testing.T) {
		t.Run("should return ApplicationID in UUID format", func(t *testing.T) {
			ts := time.Now()
			res := validLoan.result(ts)
			assert.Regexp(t, uuidrx, res.ApplicationID)
		})

		t.Run("should return Timestamp in RFC3339 format", func(t *testing.T) {
			ts := time.Now()
			res := validLoan.result(ts)
			assert.Equal(t, ts.Format(time.RFC3339), res.Timestamp)
		})

		t.Run("should return truthy eligible if valid", func(t *testing.T) {
			res := validLoan.result(time.Now())
			assert.Equal(t, true, res.Eligible)
		})

		t.Run("should return falsy eligible if invalid", func(t *testing.T) {
			l := validLoan
			l.MonthlyIncome = 9999.99 // Invalid income
			res := l.result(time.Now())
			assert.Equal(t, false, res.Eligible)
		})

		t.Run("should return eligibility reason if valid", func(t *testing.T) {
			res := validLoan.result(time.Now())
			assert.Equal(t, "Eligible under base rules", res.Reason)

		})

		t.Run("should return invalid reason if invalid", func(t *testing.T) {
			l := validLoan
			l.MonthlyIncome = 9999.99 // Invalid income
			res := l.result(time.Now())
			assert.Equal(t, "Monthly income is insufficient", res.Reason)
		})
	})

	t.Run("toRecord: should return LoanRecord with correct values", func(t *testing.T) {
		res := LoanResult{
			ApplicationID: "APP-123456",
			Eligible:      true,
			Reason:        "Eligible under base rules",
			Timestamp:     "2023-10-15T15:04:05+07:00",
		}
		ts := time.Date(2023, 10, 15, 15, 4, 5, 0, time.FixedZone("Asia/Bangkok", 7*60*60))

		record := validLoan.toRecord(res, ts)

		assert.Equal(t, "APP-123456", record.ApplicationID)
		assert.Equal(t, "John Doe", record.FullName)
		assert.Equal(t, 15000.0, record.MonthlyIncome)
		assert.Equal(t, 100000.0, record.LoanAmount)
		assert.Equal(t, "personal", record.LoanPurpose)
		assert.Equal(t, 30, record.Age)
		assert.Equal(t, "0812345678", record.PhoneNumber)
		assert.Equal(t, "john@example.com", record.Email)
		assert.Equal(t, true, record.Eligible)
		assert.Equal(t, "Eligible under base rules", record.Reason)
		assert.Equal(t, ts, record.Timestamp)
	})
}
