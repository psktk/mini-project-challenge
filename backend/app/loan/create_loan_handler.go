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
		c.JSON(http.StatusBadRequest, badRequest(err))
		return
	}

	res := LoanResult{
		ApplicationID: uuid.NewString(),
		Eligible:      true,
		Reason:        "Eligible under base rules",
	}
	if err := req.validate(); err != nil {
		res.Eligible = false
		res.Reason = err.Error()
	}

	loc, _ := time.LoadLocation("Asia/Bangkok")
	ts := time.Now().In(loc)
	res.Timestamp = ts.Format(time.RFC3339)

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
