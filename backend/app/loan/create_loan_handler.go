package loan

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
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

	loc, _ := time.LoadLocation("Asia/Bangkok")
	response := LoanResult{
		ApplicationID: "APP-123456",
		Eligible:      true,
		Reason:        "Eligible under base rules",
		Timestamp:     time.Now().In(loc).Format(time.RFC3339),
	}

	c.JSON(http.StatusOK, response)
}
