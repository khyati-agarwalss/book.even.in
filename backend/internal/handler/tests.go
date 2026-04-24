package handler

import (
	"net/http"
	"strconv"

	"even-backend/internal/repository"

	"github.com/gin-gonic/gin"
)

func ListTests(c *gin.Context) {
	concern := c.Query("concern")
	search := c.Query("search")
	sortBy := c.Query("sort")

	tests, err := repository.ListTests(concern, search, sortBy)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if tests == nil {
    c.JSON(http.StatusOK, gin.H{"tests": []any{}, "total": 0})
    return
	}
	c.JSON(http.StatusOK, gin.H{
		"tests": tests,
		"total": len(tests),
	})
}

func GetTest(c *gin.Context) {
	slug := c.Param("slug")
	test, err := repository.GetTestBySlug(slug)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "test not found"})
		return
	}
	c.JSON(http.StatusOK, test)
}

func ListConcerns(c *gin.Context) {
	concerns, err := repository.ListConcerns()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if concerns == nil {
    c.JSON(http.StatusOK, gin.H{"concerns": []any{}})
    return
	}
	c.JSON(http.StatusOK, gin.H{"concerns": concerns})
}

func GetUpsellSuggestions(c *gin.Context) {
	var body struct {
		TestIDs []string `json:"test_ids"`
	}
	if err := c.ShouldBindJSON(&body); err != nil || len(body.TestIDs) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "test_ids required"})
		return
	}
	bundles, err := repository.GetUpsellSuggestions(body.TestIDs)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if bundles == nil {
    c.JSON(http.StatusOK, gin.H{"bundles": []any{}})
    return
	}
	c.JSON(http.StatusOK, gin.H{"bundles": bundles})
}

// suppress unused import warning
var _ = strconv.Itoa