package loan

import (
	"context"
	"database/sql"
	"time"
)

type storage struct {
	db *sql.DB
}

func NewStorage(db *sql.DB) *storage {
	return &storage{db}
}

type storager interface {
	CreateLoan(ctx context.Context, l LoanRecord) error
}

func (s *storage) CreateLoan(ctx context.Context, l LoanRecord) error {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	_, err := s.db.ExecContext(ctx, `
		INSERT INTO loans (application_id, full_name, monthly_income, loan_amount,
			loan_purpose, age, phone_number, email, eligible, reason, timestamp)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
	`,
		l.ApplicationID,
		l.FullName,
		l.MonthlyIncome,
		l.LoanAmount,
		l.LoanPurpose,
		l.Age,
		l.PhoneNumber,
		l.Email,
		l.Eligible,
		l.Reason,
		l.Timestamp,
	)
	return err
}
