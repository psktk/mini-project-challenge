package loan

import (
	"strings"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestValidateFullName(t *testing.T) {
	testCases := []struct {
		name         string
		fullName     string
		expectError  bool
		errorMessage string
	}{
		{
			name:        "Valid full name - minimum length",
			fullName:    "A B",
			expectError: false,
		},
		{
			name:        "Valid full name - maximum length",
			fullName:    strings.Repeat("A", 255),
			expectError: false,
		},
		{
			name:         "Invalid full name - below minimum length",
			fullName:     "A",
			expectError:  true,
			errorMessage: "Full name must be between 2 and 255 characters",
		},
		{
			name:         "Invalid full name - above maximum length",
			fullName:     strings.Repeat("A", 256),
			expectError:  true,
			errorMessage: "Full name must be between 2 and 255 characters",
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			err := validateFullName(tc.fullName)

			if tc.expectError {
				assert.Error(t, err)
				assert.Equal(t, tc.errorMessage, err.Error())
			} else {
				assert.NoError(t, err)
			}
		})
	}
}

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

func TestValidateAge(t *testing.T) {
	testCases := []struct {
		name         string
		age          int
		expectError  bool
		errorMessage string
	}{
		{
			name:        "Valid age - exactly at minimum",
			age:         20,
			expectError: false,
		},
		{
			name:        "Valid age - exactly at maximum",
			age:         60,
			expectError: false,
		},
		{
			name:        "Valid age - within range",
			age:         30,
			expectError: false,
		},
		{
			name:         "Invalid age - below minimum",
			age:          19,
			expectError:  true,
			errorMessage: "Age not in range (must be between 20-60)",
		},
		{
			name:         "Invalid age - above maximum",
			age:          61,
			expectError:  true,
			errorMessage: "Age not in range (must be between 20-60)",
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			err := validateAge(tc.age)

			if tc.expectError {
				assert.Error(t, err)
				assert.Equal(t, tc.errorMessage, err.Error())
			} else {
				assert.NoError(t, err)
			}
		})
	}
}

func TestValidateLoanPurpose(t *testing.T) {
	testCases := []struct {
		name         string
		purpose      string
		expectError  bool
		errorMessage string
	}{
		{
			name:        "Valid purpose - personal loan",
			purpose:     "personal",
			expectError: false,
		},
		{
			name:        "Valid purpose - home improvement",
			purpose:     "home improvement",
			expectError: false,
		},
		{
			name:         "Invalid purpose - business loan",
			purpose:      "business",
			expectError:  true,
			errorMessage: "Business loans not supported",
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			err := validateLoanPurpose(tc.purpose)

			if tc.expectError {
				assert.Error(t, err)
				assert.Equal(t, tc.errorMessage, err.Error())
			} else {
				assert.NoError(t, err)
			}
		})
	}
}

func TestValidateLoanAmount(t *testing.T) {
	testCases := []struct {
		name          string
		loanAmount    float64
		monthlyIncome float64
		expectError   bool
		errorMessage  string
	}{
		{
			name:          "Valid loan amount - exactly 12 months of income",
			loanAmount:    120000.0,
			monthlyIncome: 10000.0,
			expectError:   false,
		},
		{
			name:          "Valid loan amount - less than 12 months of income",
			loanAmount:    100000.0,
			monthlyIncome: 10000.0,
			expectError:   false,
		},
		{
			name:          "Invalid loan amount - more than 12 months of income",
			loanAmount:    130000.0,
			monthlyIncome: 10000.0,
			expectError:   true,
			errorMessage:  "Loan amount cannot exceed 12 months of income",
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			err := validateLoanAmount(tc.loanAmount, tc.monthlyIncome)

			if tc.expectError {
				assert.Error(t, err)
				assert.Equal(t, tc.errorMessage, err.Error())
			} else {
				assert.NoError(t, err)
			}
		})
	}
}
