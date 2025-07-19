package app

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func (h *handler) HealthCheck(c *gin.Context) {
	c.String(http.StatusOK, "ok")
}
