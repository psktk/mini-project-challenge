package loan

import "time"

type LoanRecord struct {
	ApplicationID string    `json:"applicationId"`
	FullName      string    `json:"fullName"`
	MonthlyIncome float64   `json:"monthlyIncome"`
	LoanAmount    float64   `json:"loanAmount"`
	LoanPurpose   string    `json:"loanPurpose"`
	Age           int       `json:"age"`
	PhoneNumber   string    `json:"phoneNumber"`
	Email         string    `json:"email"`
	Eligible      bool      `json:"eligible"`
	Reason        string    `json:"reason"`
	Timestamp     time.Time `json:"timestamp"`
}
