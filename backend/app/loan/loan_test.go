package loan

import (
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
)

func TestLoanRequest(t *testing.T) {
	t.Run("toRecord: should return LoanRecord with correct values", func(t *testing.T) {
		req := LoanRequest{
			FullName:      "John Doe",
			MonthlyIncome: 50000,
			LoanAmount:    100000,
			LoanPurpose:   "personal",
			Age:           30,
			PhoneNumber:   "0812345678",
			Email:         "john@example.com",
		}
		res := LoanResult{
			ApplicationID: "APP-123456",
			Eligible:      true,
			Reason:        "Eligible under base rules",
			Timestamp:     "2023-10-15T15:04:05+07:00",
		}
		ts := time.Date(2023, 10, 15, 15, 4, 5, 0, time.FixedZone("Asia/Bangkok", 7*60*60))

		record := req.toRecord(res, ts)

		assert.Equal(t, "APP-123456", record.ApplicationID)
		assert.Equal(t, "John Doe", record.FullName)
		assert.Equal(t, float64(50000), record.MonthlyIncome)
		assert.Equal(t, float64(100000), record.LoanAmount)
		assert.Equal(t, "personal", record.LoanPurpose)
		assert.Equal(t, 30, record.Age)
		assert.Equal(t, "0812345678", record.PhoneNumber)
		assert.Equal(t, "john@example.com", record.Email)
		assert.Equal(t, true, record.Eligible)
		assert.Equal(t, "Eligible under base rules", record.Reason)
		assert.Equal(t, ts, record.Timestamp)
	})
}
