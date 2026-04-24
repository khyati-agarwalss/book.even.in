package handler

import (
	"net/http"

	"even-backend/internal/repository"

	"github.com/gin-gonic/gin"
)

func ListFacilities(c *gin.Context) {
	facilities, err := repository.ListFacilities()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{
		"facilities": facilities,
		"total":      len(facilities),
	})
}