package loan

import "errors"

func bindMonthlyIncome(income float64) error {
	if income < 5000 || income > 5000000 {
		return errors.New("Monthly income must be between 5,000 and 5,000,000")
	}
	return nil
}
