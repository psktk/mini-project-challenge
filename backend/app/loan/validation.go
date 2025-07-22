package loan

import "errors"

func validateMonthlyIncome(income float64) error {
	if income < 10000.0 {
		return errors.New("Monthly income is insufficient")
	}
	return nil
}

func validateAge(age int) error {
	if age < 20 || age > 60 {
		return errors.New("Age not in range (must be between 20-60)")
	}
	return nil
}

func validateLoanPurpose(purpose string) error {
	if purpose == "business" {
		return errors.New("Business loans not supported")
	}
	return nil
}

func validateLoanAmount(loan, income float64) error {
	if loan > 12*income {
		return errors.New("Loan amount cannot exceed 12 months of income")
	}
	return nil
}
