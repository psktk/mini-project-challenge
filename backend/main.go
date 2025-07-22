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

func main() {
	db, err := setupDB()
	if err != nil {
		slog.Error("Failed to setup database", "error", err)
		panic(fmt.Sprintf("Database setup failed: %v", err))
	}

	router := setupRouter(db)

	srv := &http.Server{
		Addr:           ":" + os.Getenv("PORT"),
		Handler:        router,
		ReadTimeout:    30 * time.Second, // Increased for spike load
		WriteTimeout:   30 * time.Second, // Increased for spike load
		IdleTimeout:    120 * time.Second,
		MaxHeaderBytes: 1 << 20, // 1 MB
	}

	setupGracefulShutdown(srv)

	startServer(srv)
}

func pgConnStr(user, password, host, port, dbname, sslmode string) string {
	return fmt.Sprintf(
		"postgres://%s:%s@%s:%s/%s?sslmode=%s",
		user, password, host, port, dbname, sslmode,
	)
}

func setupDB() (*sql.DB, error) {
	slog.Info("Setting up database connection...")

	db, err := sql.Open("postgres", pgConnStr(
		os.Getenv("DB_USER"),
		os.Getenv("DB_PASSWORD"),
		os.Getenv("DB_HOST"),
		os.Getenv("DB_PORT"),
		os.Getenv("DB_NAME"),
		os.Getenv("DB_SSLMODE"),
	))
	if err != nil {
		return nil, fmt.Errorf("failed to open database: %w", err)
	}

	// Configure connection pool for spike load performance
	// With 5 replicas, each handling ~200 concurrent users during spike
	db.SetMaxOpenConns(25)                  // Increased for spike load (25 per replica)
	db.SetMaxIdleConns(10)                  // More idle connections for quick reuse
	db.SetConnMaxLifetime(15 * time.Minute) // Longer lifetime to reduce connection churn
	db.SetConnMaxIdleTime(5 * time.Minute)  // Close idle connections after 5 minutes

	if err := db.Ping(); err != nil {
		return nil, fmt.Errorf("failed to ping database: %w", err)
	}

	slog.Info("Database connection established successfully")

	return db, nil
}

func setupRouter(db *sql.DB) *gin.Engine {
	slog.Info("Setting up API routes...")

	// Set Gin to release mode for better performance
	gin.SetMode(gin.ReleaseMode)

	// Create router with optimized settings for high load
	router := gin.New()

	// Add minimal middleware for performance
	router.Use(gin.Recovery())

	// Optimized CORS configuration
	config := cors.DefaultConfig()
	config.AllowOrigins = []string{os.Getenv("PUBLIC_FRONTEND_URL") + ":" + os.Getenv("PUBLIC_FRONTEND_PORT")} // Allow frontend origin
	config.AllowMethods = []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"}
	config.AllowHeaders = []string{"Origin", "Content-Type", "Accept", "Authorization"}
	config.AllowCredentials = false // Disable for better performance if not needed
	config.MaxAge = 3600            // Cache preflight for 1 hour
	router.Use(cors.New(config))

	{
		h := app.NewHandler()
		router.GET("/health", h.HealthCheck)
	}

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
	slog.Info("Server starting on port " + os.Getenv("PORT") + "...")
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		slog.Info(fmt.Sprintf("Error starting server: %v", err))
	}
	slog.Info("Server exiting")
}
