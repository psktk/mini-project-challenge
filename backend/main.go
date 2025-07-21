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

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"

	"gitdev.devops.krungthai.com/mini-project-challenge/team049/app"
	"gitdev.devops.krungthai.com/mini-project-challenge/team049/app/loan"
)

var (
	port = os.Getenv("PORT")
)

func main() {
	router := setupRouter()

	srv := &http.Server{
		Addr:    ":" + port,
		Handler: router,
	}

	setupGracefulShutdown(srv)

	startServer(srv)
}

func setupRouter() *gin.Engine {
	router := gin.Default()

	config := cors.DefaultConfig()
	config.AllowOrigins = []string{os.Getenv("PUBLIC_FRONTEND_URL") + ":" + os.Getenv("PUBLIC_FRONTEND_PORT")} // Allow frontend origin
	config.AllowMethods = []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"}
	config.AllowHeaders = []string{"Origin", "Content-Type", "Accept", "Authorization"}
	router.Use(cors.New(config))

	h := app.NewHandler()

	router.GET("/health", h.HealthCheck)

	// API v1 routes
	v1 := router.Group("/api/v1")
	{
		h := loan.NewHandler(nil)
		v1.POST("/loans", h.CreateLoan)
	}

	return router
}

func setupGracefulShutdown(srv *http.Server) {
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
}

func startServer(srv *http.Server) {
	slog.Info("Server starting on port " + port + "...")
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		slog.Info(fmt.Sprintf("Error starting server: %v", err))
	}
	slog.Info("Server exiting")
}
