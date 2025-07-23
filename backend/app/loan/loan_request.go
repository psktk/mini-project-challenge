package loan

import (
	"errors"
	"strings"
	"time"

	"github.com/google/uuid"
)

type LoanRequest struct {
	FullName      string  `json:"fullName"`
	MonthlyIncome float64 `json:"monthlyIncome"`
	LoanAmount    float64 `json:"loanAmount"`
	LoanPurpose   string  `json:"loanPurpose"`
	Age           int     `json:"age"`
	PhoneNumber   string  `json:"phoneNumber"`
	Email         string  `json:"email"`
}

func (l LoanRequest) validateRequiredFields() error {
	missingFields := []string{}

	if l.FullName == "" {
		missingFields = append(missingFields, "fullName")
	}
	if l.MonthlyIncome == 0 {
		missingFields = append(missingFields, "monthlyIncome")
	}
	if l.LoanAmount == 0 {
		missingFields = append(missingFields, "loanAmount")
	}
	if l.LoanPurpose == "" {
		missingFields = append(missingFields, "loanPurpose")
	}
	if l.Age == 0 {
		missingFields = append(missingFields, "age")
	}
	if l.PhoneNumber == "" {
		missingFields = append(missingFields, "phoneNumber")
	}
	if l.Email == "" {
		missingFields = append(missingFields, "email")
	}

	if len(missingFields) > 0 {
		return errors.New("missing required fields: " + strings.Join(missingFields, ", "))
	}

	return nil
}

func (l LoanRequest) bind() error {
	if err := l.validateRequiredFields(); err != nil {
		return err
	}
	if err := validateFullName(l.FullName); err != nil {
		return err
	}
	if err := bindMonthlyIncome(l.MonthlyIncome); err != nil {
		return err
	}
	if err := bindLoanAmount(l.LoanAmount); err != nil {
		return err
	}
	if err := bindLoanPurpose(l.LoanPurpose); err != nil {
		return err
	}
	if err := bindAge(l.Age); err != nil {
		return err
	}
	if err := bindPhoneNumber(l.PhoneNumber); err != nil {
		return err
	}
	if err := bindEmail(l.Email); err != nil {
		return err
	}
	return nil
}

func (l LoanRequest) validate() error {
	if err := validateMonthlyIncome(l.MonthlyIncome); err != nil {
		return err
	}
	if err := validateAge(l.Age); err != nil {
		return err
	}
	if err := validateLoanPurpose(l.LoanPurpose); err != nil {
		return err
	}
	if err := validateLoanAmount(l.LoanAmount, l.MonthlyIncome); err != nil {
		return err
	}
	return nil
}

func (l LoanRequest) result(t time.Time) LoanResult {
	res := LoanResult{
		ApplicationID: uuid.NewString(),
		Eligible:      true,
		Reason:        "Eligible under base rules",
		Timestamp:     t.Format(time.RFC3339),
	}
	if err := l.validate(); err != nil {
		res.Eligible = false
		res.Reason = err.Error()
	}
	return res
}

func (l LoanRequest) toRecord(r LoanResult, t time.Time) LoanRecord {
	return LoanRecord{
		ApplicationID: r.ApplicationID,
		FullName:      l.FullName,
		MonthlyIncome: l.MonthlyIncome,
		LoanAmount:    l.LoanAmount,
		LoanPurpose:   l.LoanPurpose,
		Age:           l.Age,
		PhoneNumber:   l.PhoneNumber,
		Email:         l.Email,
		Eligible:      r.Eligible,
		Reason:        r.Reason,
		Timestamp:     t,
	}
}
