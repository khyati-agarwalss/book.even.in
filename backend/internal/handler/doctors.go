package handler

import (
	"net/http"
	"strconv"

	"even-backend/internal/repository"

	"github.com/gin-gonic/gin"
)

func ListDoctors(c *gin.Context) {
	speciality := c.Query("speciality")
	consultType := c.Query("type") // video | inperson
	city := c.Query("city")

	doctors, err := repository.ListDoctors(speciality, consultType, city)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if doctors == nil {
    c.JSON(http.StatusOK, gin.H{"doctors": []any{}, "total": 0})
    return
	}
	c.JSON(http.StatusOK, gin.H{
		"doctors": doctors,
		"total":   len(doctors),
	})
}

func GetDoctor(c *gin.Context) {
	id := c.Param("id")
	doctor, err := repository.GetDoctorByID(id)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "doctor not found"})
		return
	}
	c.JSON(http.StatusOK, doctor)
}

func GetDoctorSlots(c *gin.Context) {
	id := c.Param("id")
	slotType := c.Query("type") // video | inperson
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "20"))

	slots, err := repository.GetDoctorSlots(id, slotType, limit)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if slots == nil {
    c.JSON(http.StatusOK, gin.H{"slots": []any{}, "total": 0})
    return
	}
	c.JSON(http.StatusOK, gin.H{"slots": slots, "total": len(slots)})
}

func ListSpecialities(c *gin.Context) {
	specs, err := repository.ListSpecialities()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"specialities": specs})
}