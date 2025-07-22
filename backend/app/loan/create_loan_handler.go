package loan

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

func (h *handler) CreateLoan(c *gin.Context) {
	var req LoanRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Invalid request data",
			"details": err.Error(),
		})
		return
	}

	if err := req.validate(); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Validation failed",
			"details": err.Error(),
		})
		return
	}

	loc, _ := time.LoadLocation("Asia/Bangkok")
	ts := time.Now().In(loc)
	res := LoanResult{
		ApplicationID: uuid.NewString(),
		Eligible:      true,
		Reason:        "Eligible under base rules",
	}

	if err := h.storage.CreateLoan(c.Request.Context(), req.toRecord(res, ts)); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to create loan",
			"details": err.Error(),
		})
		return
	}

	res.Timestamp = ts.Format(time.RFC3339)

	c.JSON(http.StatusOK, res)
}
