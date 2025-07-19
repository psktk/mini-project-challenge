package app

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
)

func TestHealthCheck(t *testing.T) {
	t.Run("should return status OK", func(t *testing.T) {
		h := NewHandler()
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)

		h.HealthCheck(c)

		assert.Equal(t, http.StatusOK, w.Code)
		assert.Equal(t, "ok", w.Body.String())
	})
}
