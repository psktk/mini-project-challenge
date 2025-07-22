package main

import (
	"context"
	"database/sql"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	_ "github.com/lib/pq"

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

func setupDB() (*sql.DB, error) {
	slog.Info("Setting up database connection...")

	connStr := fmt.Sprintf(
		"postgres://%s:%s@%s:%s/%s?sslmode=%s",
		os.Getenv("DB_USER"), os.Getenv("DB_PASSWORD"),
		os.Getenv("DB_HOST"), os.Getenv("DB_PORT"),
		os.Getenv("DB_NAME"), os.Getenv("DB_SSLMODE"),
	)
	db, err := sql.Open("postgres", connStr)
	if err != nil {
		return nil, fmt.Errorf("failed to open database: %w", err)
	}

	if err := db.Ping(); err != nil {
		return nil, fmt.Errorf("failed to ping database: %w", err)
	}

	slog.Info("Database connection established successfully")

	return db, nil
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

	db, err := setupDB()
	if err != nil {
		slog.Error("Failed to setup database", "error", err)
		panic(fmt.Sprintf("Database setup failed: %v", err))
	}

	slog.Info("Database setup completed, setting up API routes...")

	// API v1 routes
	v1 := router.Group("/api/v1")
	{
		h := loan.NewHandler(loan.NewStorage(db))
		v1.POST("/loans", h.CreateLoan)
	}

	slog.Info("All routes setup completed")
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
