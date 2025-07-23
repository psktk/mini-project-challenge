package loan

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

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
