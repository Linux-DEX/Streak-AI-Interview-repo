package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type coordinate struct {
	x_axis int
	y_axis int
}

var coordinates = []coordinate{
	{x_axis: 20, y_axis: 38},
	{x_axis: 27, y_axis: 12},
}

func getPath(c *gin.Context) {
	if err := c.BindJSON(&coordinates); err != nil {
		return
	}
	c.IndentedJSON(http.StatusAccepted, gin.H{"message": "get path func call"})
}

func rootFunc(c *gin.Context) {
	c.IndentedJSON(http.StatusAccepted, "Root path")
}

func main() {
	router := gin.Default()
	router.GET("/", rootFunc)
	router.POST("/find-path", getPath)

	router.Run("localhost:8080")
}
