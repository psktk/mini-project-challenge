package loan

import (
	"errors"
	"slices"
)

func bindMonthlyIncome(income float64) error {
	if income < 5000 || income > 5000000 {
		return errors.New("Monthly income must be between 5,000 and 5,000,000")
	}
	return nil
}

func bindLoanAmount(amount float64) error {
	if amount < 1000 || amount > 5000000 {
		return errors.New("Loan amount must be between 1,000 and 5,000,000")
	}
	return nil
}

func bindLoanPurpose(purpose string) error {
	if !slices.Contains([]string{"education", "home", "car", "business", "personal"}, purpose) {
		return errors.New("Loan purpose must be one of: education, home, car, business, personal")
	}
	return nil
}

func bindAge(age int) error {
	if age < 0 {
		return errors.New("Age must be a number more than 0")
	}
	return nil
}
