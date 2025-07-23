package loan

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

func (h *handler) CreateLoan(c *gin.Context) {
	var l LoanRequest
	if err := c.ShouldBindJSON(&l); err != nil {
		c.JSON(http.StatusBadRequest, badRequest(err))
		return
	}

	if err := l.bind(); err != nil {
		c.JSON(http.StatusBadRequest, badRequest(err))
		return
	}

	t := time.Now().In(bkk)
	res := l.result(t)

	if err := h.storage.CreateLoan(c.Request.Context(), l.toRecord(res, t)); err != nil {
		c.JSON(http.StatusInternalServerError, internalErr(err))
		return
	}

	c.JSON(http.StatusOK, res)
}
