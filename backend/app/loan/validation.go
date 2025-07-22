package loan

import "errors"

func validateMonthlyIncome(income float64) error {
	if income < 10000.0 {
		return errors.New("Monthly income is insufficient")
	}
	return nil
}
