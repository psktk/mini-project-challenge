package loan

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
	_ "modernc.org/sqlite"
)

func TestCreateLoanIT(t *testing.T) {
	t.Run("should create loan successfully", func(t *testing.T) {
		db, _ := sql.Open("sqlite", "file:TestCreateLoanIT?mode=memory&cache=shared")
		defer db.Close()

		_, err := db.Exec(`CREATE TABLE IF NOT EXISTS loans (
			application_id TEXT PRIMARY KEY,
			full_name TEXT NOT NULL,
			monthly_income REAL NOT NULL,
			loan_amount REAL NOT NULL,
			loan_purpose TEXT NOT NULL,
			age INTEGER NOT NULL,
			phone_number TEXT NOT NULL,
			email TEXT NOT NULL,
			eligible BOOLEAN NOT NULL,
			reason TEXT NOT NULL,
			timestamp TIMESTAMP NOT NULL
		)`)
		assert.NoError(t, err)

		h := NewHandler(NewStorage(db))
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)

		c.Request, _ = http.NewRequest("POST", "/api/v1/loans", strings.NewReader(`{
			"fullName": "John Doe",
			"monthlyIncome": 50000,
			"loanAmount": 100000,
			"loanPurpose": "personal",
			"age": 30,
			"phoneNumber": "0812345678",
			"email": "john@example.com"
		}`))
		c.Request.Header.Set("Content-Type", "application/json")

		h.CreateLoan(c)

		assert.Equal(t, http.StatusOK, w.Code)

		var res LoanResult
		json.Unmarshal(w.Body.Bytes(), &res)
		assert.Regexp(t, "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-4[a-fA-F0-9]{3}-[89abAB][a-fA-F0-9]{3}-[a-fA-F0-9]{12}$", res.ApplicationID)
		assert.Equal(t, true, res.Eligible)
		assert.Equal(t, "Eligible under base rules", res.Reason)
		assert.NotEmpty(t, res.Timestamp)
		assert.True(t, strings.HasSuffix(res.Timestamp, "+07:00"))

		var r LoanRecord
		err = db.QueryRow("SELECT * FROM loans WHERE application_id = $1", res.ApplicationID).
			Scan(&r.ApplicationID, &r.FullName, &r.MonthlyIncome, &r.LoanAmount, &r.LoanPurpose, &r.Age, &r.PhoneNumber, &r.Email, &r.Eligible, &r.Reason, &r.Timestamp)
		assert.NoError(t, err)
		assert.Equal(t, res.ApplicationID, r.ApplicationID)
		assert.Equal(t, "John Doe", r.FullName)
		assert.Equal(t, float64(50000), r.MonthlyIncome)
		assert.Equal(t, float64(100000), r.LoanAmount)
		assert.Equal(t, "personal", r.LoanPurpose)
		assert.Equal(t, 30, r.Age)
		assert.Equal(t, "0812345678", r.PhoneNumber)
		assert.Equal(t, "john@example.com", r.Email)
		assert.Equal(t, true, r.Eligible)
		assert.Equal(t, "Eligible under base rules", r.Reason)
		assert.NotEmpty(t, r.Timestamp)
	})
}
