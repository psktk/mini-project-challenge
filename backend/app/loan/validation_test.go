package loan

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestValidateMonthlyIncome(t *testing.T) {
	testCases := []struct {
		name          string
		monthlyIncome float64
		expectError   bool
		errorMessage  string
	}{
		{
			name:          "Valid income - exactly at minimum threshold",
			monthlyIncome: 10000.0,
			expectError:   false,
		},
		{
			name:          "Valid income - above minimum threshold",
			monthlyIncome: 15000.0,
			expectError:   false,
		},
		{
			name:          "Valid income - significantly above minimum",
			monthlyIncome: 50000.0,
			expectError:   false,
		},
		{
			name:          "Invalid income - below minimum threshold",
			monthlyIncome: 9999.99,
			expectError:   true,
			errorMessage:  "Monthly income is insufficient",
		},
		{
			name:          "Invalid income - significantly below minimum",
			monthlyIncome: 5000.0,
			expectError:   true,
			errorMessage:  "Monthly income is insufficient",
		},
		{
			name:          "Invalid income - zero income",
			monthlyIncome: 0.0,
			expectError:   true,
			errorMessage:  "Monthly income is insufficient",
		},
		{
			name:          "Invalid income - negative income",
			monthlyIncome: -1000.0,
			expectError:   true,
			errorMessage:  "Monthly income is insufficient",
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			err := validateMonthlyIncome(tc.monthlyIncome)

			if tc.expectError {
				assert.Error(t, err)
				assert.Equal(t, tc.errorMessage, err.Error())
			} else {
				assert.NoError(t, err)
			}
		})
	}
}
