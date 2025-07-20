package loan

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
)

func TestCreateLoan(t *testing.T) {
	t.Run("binding_fails", func(t *testing.T) {
		h := &handler{}
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)

		c.Request, _ = http.NewRequest("POST", "/api/v1/loans", strings.NewReader(`{"fullName": "John"}`))
		c.Request.Header.Set("Content-Type", "application/json")

		h.CreateLoan(c)

		assert.Equal(t, http.StatusBadRequest, w.Code)

		var response map[string]interface{}
		json.Unmarshal(w.Body.Bytes(), &response)
		assert.Equal(t, "Invalid request data", response["error"])
		assert.Contains(t, response, "details")
	})

	t.Run("success", func(t *testing.T) {
		h := &handler{}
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

		var response LoanResponse
		json.Unmarshal(w.Body.Bytes(), &response)
		assert.Equal(t, "APP-123456", response.ApplicationID)
		assert.Equal(t, true, response.Eligible)
		assert.Equal(t, "Eligible under base rules", response.Reason)
		assert.NotEmpty(t, response.Timestamp)
		assert.True(t, strings.HasSuffix(response.Timestamp, "+07:00"))
	})
}
