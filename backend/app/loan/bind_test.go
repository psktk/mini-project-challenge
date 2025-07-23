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
