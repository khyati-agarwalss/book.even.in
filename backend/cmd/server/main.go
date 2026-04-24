package main

import (
	"log"
	"net/http"
	"os"
	"strings"

	"even-backend/internal/config"
	"even-backend/internal/handler"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func corsMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		if os.Getenv("ENV") == "development" {
			c.Header("Access-Control-Allow-Origin", "*")
		} else {
			origins := os.Getenv("ALLOWED_ORIGINS")
			for _, origin := range strings.Split(origins, ",") {
				if c.Request.Header.Get("Origin") == strings.TrimSpace(origin) {
					c.Header("Access-Control-Allow-Origin", strings.TrimSpace(origin))
					break
				}
			}
		}
		c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Header("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(http.StatusNoContent)
			return
		}
		c.Next()
	}
}

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file, using environment variables")
	}

	// Init DB
	config.InitDB()

	r := gin.Default()
	r.Use(corsMiddleware())

	// Health check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status":  "ok",
			"service": "even-backend",
			"env":     os.Getenv("ENV"),
		})
	})

	api := r.Group("/api")
	{
		// Tests
		api.GET("/tests", handler.ListTests)
		api.GET("/tests/:slug", handler.GetTest)

		// Concerns (separate — avoids Gin wildcard conflict with /tests/:slug)
		api.GET("/concerns", handler.ListConcerns)

		// Upsell
		api.POST("/cart/upsell", handler.GetUpsellSuggestions)

		// Doctors
		api.GET("/doctors", handler.ListDoctors)
		api.GET("/doctors/:id", handler.GetDoctor)
		api.GET("/doctors/:id/slots", handler.GetDoctorSlots)
		api.GET("/specialities", handler.ListSpecialities)

		// Facilities
		api.GET("/facilities", handler.ListFacilities)
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("✅ Server running on :%s", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatalf("Failed to start: %v", err)
	}
}