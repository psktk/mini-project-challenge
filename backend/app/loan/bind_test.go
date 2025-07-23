package loan

import (
	"strings"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestBindFullName(t *testing.T) {
	testCases := []struct {
		fullName string
		errMsg   string
	}{
		{
			fullName: "A B",
			errMsg:   "",
		},
		{
			fullName: strings.Repeat("A", 255),
			errMsg:   "",
		},
		{
			fullName: "A",
			errMsg:   "Full name must be between 2 and 255 characters",
		},
		{
			fullName: strings.Repeat("A", 256),
			errMsg:   "Full name must be between 2 and 255 characters",
		},
	}

	for _, tc := range testCases {
		err := bindFullName(tc.fullName)

		if tc.errMsg == "" {
			assert.NoError(t, err)
		} else {
			assert.Error(t, err)
			assert.Equal(t, tc.errMsg, err.Error())
		}
	}
}

func TestBindMonthlyIncome(t *testing.T) {
	testCases := []struct {
		income float64
		errMsg string
	}{
		{4999, "Monthly income must be between 5,000 and 5,000,000"},
		{5000, ""},
		{5000000, ""},
		{5000001, "Monthly income must be between 5,000 and 5,000,000"},
	}

	for _, tc := range testCases {
		err := bindMonthlyIncome(tc.income)
		if tc.errMsg == "" {
			assert.Nil(t, err)
		} else {
			assert.EqualError(t, err, tc.errMsg)
		}
	}
}

func TestBindLoanAmount(t *testing.T) {
	testCases := []struct {
		amount float64
		errMsg string
	}{
		{999, "Loan amount must be between 1,000 and 5,000,000"},
		{1000, ""},
		{5000000, ""},
		{5000001, "Loan amount must be between 1,000 and 5,000,000"},
	}

	for _, tc := range testCases {
		err := bindLoanAmount(tc.amount)
		if tc.errMsg == "" {
			assert.Nil(t, err)
		} else {
			assert.EqualError(t, err, tc.errMsg)
		}
	}
}

func TestBindLoanPurpose(t *testing.T) {
	testCases := []struct {
		purpose string
		errMsg  string
	}{
		{"education", ""},
		{"home", ""},
		{"car", ""},
		{"business", ""},
		{"personal", ""},
		{"vacation", "Loan purpose must be one of: education, home, car, business, personal"},
	}

	for _, tc := range testCases {
		err := bindLoanPurpose(tc.purpose)
		if tc.errMsg == "" {
			assert.Nil(t, err)
		} else {
			assert.EqualError(t, err, tc.errMsg)
		}
	}
}

func TestBindAge(t *testing.T) {
	testCases := []struct {
		age    int
		errMsg string
	}{
		{-1, "Age must be a number more than 0"},
		{1, ""},
		{20, ""},
		{60, ""},
	}

	for _, tc := range testCases {
		err := bindAge(tc.age)
		if tc.errMsg == "" {
			assert.Nil(t, err)
		} else {
			assert.EqualError(t, err, tc.errMsg)
		}
	}
}

func TestBindPhoneNumber(t *testing.T) {
	testCases := []struct {
		phone  string
		errMsg string
	}{
		{"123456789", "Phone number must be 10 digits"},
		{"1234567890", ""},
		{"12345678901", "Phone number must be 10 digits"},
		{"08512A4567", "Phone number must be numeric"},
	}

	for _, tc := range testCases {
		err := bindPhoneNumber(tc.phone)
		if tc.errMsg == "" {
			assert.Nil(t, err)
		} else {
			assert.EqualError(t, err, tc.errMsg)
		}
	}
}

func TestBindEmail(t *testing.T) {
	testCases := []struct {
		email  string
		errMsg string
	}{
		{"invalid-email", "Email must be a valid email address"},
		{"valid.email@example.com", ""},
		{"another.valid.email@example.co.uk", ""},
		{"invalid.email@.com", "Email must be a valid email address"},
	}

	for _, tc := range testCases {
		err := bindEmail(tc.email)
		if tc.errMsg == "" {
			assert.Nil(t, err)
		} else {
			assert.EqualError(t, err, tc.errMsg)
		}
	}
}
