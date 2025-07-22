package loan

import (
	"errors"
	"strings"
	"time"
)

type Error struct {
	Message string `json:"message"`
	Reason  string `json:"reason"`
}

func badRequest(err error) Error {
	return Error{
		Message: "Invalid request body",
		Reason:  err.Error(),
	}
}

type LoanRequest struct {
	FullName      string  `json:"fullName" binding:"required,min=2,max=100"`
	MonthlyIncome float64 `json:"monthlyIncome" binding:"required,min=5000,max=5000000"`
	LoanAmount    float64 `json:"loanAmount" binding:"required,min=1000,max=5000000"`
	LoanPurpose   string  `json:"loanPurpose" binding:"required"`
	Age           int     `json:"age" binding:"required,min=1"`
	PhoneNumber   string  `json:"phoneNumber" binding:"required,len=10"`
	Email         string  `json:"email" binding:"required,email"`
}

type LoanResult struct {
	ApplicationID string `json:"applicationId"`
	Eligible      bool   `json:"eligible"`
	Reason        string `json:"reason"`
	Timestamp     string `json:"timestamp"`
}

func (l LoanRequest) validateRequiredFields() error {
	missingFields := []string{}

	if l.FullName == "" {
		missingFields = append(missingFields, "fullName")
	}
	if l.MonthlyIncome <= 0 {
		missingFields = append(missingFields, "monthlyIncome")
	}
	if l.LoanAmount <= 0 {
		missingFields = append(missingFields, "loanAmount")
	}
	if l.LoanPurpose == "" {
		missingFields = append(missingFields, "loanPurpose")
	}
	if l.Age <= 0 {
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

type handler struct {
	storage storager
}

func NewHandler(storage storager) *handler {
	return &handler{
		storage: storage,
	}
}
