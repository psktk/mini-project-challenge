package loan

import (
	"errors"
	"regexp"
	"slices"
	"unicode/utf8"
)

func bindFullName(name string) error {
	if len := utf8.RuneCountInString(name); len < 2 || len > 255 {
		return errors.New("Full name must be between 2 and 255 characters")
	}
	return nil
}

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

func bindPhoneNumber(phone string) error {
	if len(phone) != 10 {
		return errors.New("Phone number must be 10 digits")
	}
	if !regexp.MustCompile(`^\d{10}$`).MatchString(phone) {
		return errors.New("Phone number must be numeric")
	}
	return nil
}

func bindEmail(email string) error {
	if !regexp.MustCompile(`^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`).MatchString(email) {
		return errors.New("Email must be a valid email address")
	}
	return nil
}
