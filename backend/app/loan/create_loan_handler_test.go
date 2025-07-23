package loan

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
)

type mockCreateLoanStorage struct {
	err error
}

func (m *mockCreateLoanStorage) CreateLoan(ctx context.Context, l LoanRecord) error {
	return m.err
}

func TestCreateLoan(t *testing.T) {
	t.Run("should return 400 when request body is invalid", func(t *testing.T) {
		h := NewHandler(&mockCreateLoanStorage{})
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)

		c.Request, _ = http.NewRequest("POST", "/api/v1/loans", strings.NewReader(`{bad json}`))
		c.Request.Header.Set("Content-Type", "application/json")

		h.CreateLoan(c)

		assert.Equal(t, http.StatusBadRequest, w.Code)

		var res Error
		json.Unmarshal(w.Body.Bytes(), &res)
		assert.Equal(t, "Invalid request body", res.Message)
		assert.NotEmpty(t, res.Reason)
	})

	t.Run("should return 400 when bind error", func(t *testing.T) {
		h := NewHandler(&mockCreateLoanStorage{})
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)

		c.Request, _ = http.NewRequest("POST", "/api/v1/loans", strings.NewReader(`{
			"fullName": "J",
			"monthlyIncome": 15000.0,
			"loanAmount": 100000.0,
			"loanPurpose": "personal",
			"age": 30,
			"phoneNumber": "0812345678",
			"email": "john@example.com"
		}`))
		c.Request.Header.Set("Content-Type", "application/json")

		h.CreateLoan(c)

		assert.Equal(t, http.StatusBadRequest, w.Code)

		var res Error
		json.Unmarshal(w.Body.Bytes(), &res)
		assert.Equal(t, "Invalid request body", res.Message)
		assert.NotEmpty(t, res.Reason)
	})

	t.Run("should have reason when validation fails", func(t *testing.T) {
		h := NewHandler(&mockCreateLoanStorage{})
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)

		c.Request, _ = http.NewRequest("POST", "/api/v1/loans", strings.NewReader(`{
			"fullName": "John Doe",
			"monthlyIncome": 9999.99,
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
		assert.Regexp(t, uuidrx, res.ApplicationID)
		assert.False(t, res.Eligible)
		assert.Equal(t, "Monthly income is insufficient", res.Reason)
		assert.NotEmpty(t, res.Timestamp)
		assert.True(t, strings.HasSuffix(res.Timestamp, "+07:00"))
	})

	t.Run("should respond 500 when storage error", func(t *testing.T) {
		h := NewHandler(&mockCreateLoanStorage{err: errors.New("storage error")})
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

		assert.Equal(t, http.StatusInternalServerError, w.Code)

		var res Error
		json.Unmarshal(w.Body.Bytes(), &res)
		assert.Equal(t, "Internal server error", res.Message)
		assert.Equal(t, "storage error", res.Reason)
	})

	t.Run("success", func(t *testing.T) {
		h := NewHandler(&mockCreateLoanStorage{})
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
		assert.Regexp(t, uuidrx, res.ApplicationID)
		assert.Equal(t, true, res.Eligible)
		assert.Equal(t, "Eligible under base rules", res.Reason)
		assert.NotEmpty(t, res.Timestamp)
		assert.True(t, strings.HasSuffix(res.Timestamp, "+07:00"))
	})
}
