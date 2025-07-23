package loan

import (
	"errors"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestBadRequest(t *testing.T) {
	t.Run("should return correct error response", func(t *testing.T) {
		e := badRequest(errors.New("test error"))

		assert.Equal(t, "Invalid request body", e.Message)
		assert.Equal(t, "test error", e.Reason)
	})
}

func TestInternalErr(t *testing.T) {
	t.Run("should return correct internal error response", func(t *testing.T) {
		e := internalErr(errors.New("storage error"))

		assert.Equal(t, "Internal server error", e.Message)
		assert.Equal(t, "storage error", e.Reason)
	})
}
