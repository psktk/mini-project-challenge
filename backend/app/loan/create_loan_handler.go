package loan

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

func (h *handler) CreateLoan(c *gin.Context) {
	var req LoanRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, badRequest(err))
		return
	}

	res := req.result()
	ts := time.Now().In(bkk)

	if err := h.storage.CreateLoan(c.Request.Context(), req.toRecord(res, ts)); err != nil {
		c.JSON(http.StatusInternalServerError, Error{
			Message: "Internal server error",
			Reason:  err.Error(),
		})
		return
	}

	res.Timestamp = ts.Format(time.RFC3339)

	c.JSON(http.StatusOK, res)
}
