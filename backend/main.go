package main

import (
	"context"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/gin-gonic/gin"
)

func main() {
	router := gin.Default()

	router.GET("/health", func(c *gin.Context) {
		c.String(http.StatusOK, "ok")
	})

	srv := &http.Server{
		Addr:    ":8080",
		Handler: router,
	}

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)

	go func() {
		<-quit
		slog.Info("Shutting down server...")

		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		if err := srv.Shutdown(ctx); err != nil {
			slog.Info(fmt.Sprintf("Server forced to shutdown: %v", err))
		}
	}()

	slog.Info("Server starting on port 8080...")
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		slog.Info(fmt.Sprintf("Error starting server: %v", err))
	}

	slog.Info("Server exiting")
}
