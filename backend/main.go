package main

import (
	"fmt"
	"net/http"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

type Coordinate struct {
	X int `json:"x"`
	Y int `json:"y"`
}

type PathRequest struct {
	Start Coordinate `json:"start"`
	End   Coordinate `json:"end"`
}

var gridSize = 20

var directions = [][]int{
	{1, 0},
	{-1, 0},
	{0, 1},
	{0, -1},
}

func isValid(x, y int) bool {
	return x >= 1 && x <= gridSize && y >= 1 && y <= gridSize
}

func makeKey(x, y int) string {
	return fmt.Sprintf("%d-%d", x, y)
}

func bfs(start, end Coordinate) []Coordinate {
	type Node struct {
		Coord Coordinate
		Path  []Coordinate
	}

	queue := []Node{{start, []Coordinate{start}}}
	visited := map[string]bool{makeKey(start.X, start.Y): true}

	for len(queue) > 0 {
		curr := queue[0]
		queue = queue[1:]

		if curr.Coord.X == end.X && curr.Coord.Y == end.Y {
			return curr.Path
		}

		for _, d := range directions {
			nx := curr.Coord.X + d[0]
			ny := curr.Coord.Y + d[1]
			key := makeKey(nx, ny)

			if isValid(nx, ny) && !visited[key] {
				visited[key] = true

				newPath := append([]Coordinate{}, curr.Path...)
				newPath = append(newPath, Coordinate{nx, ny})

				queue = append(queue, Node{Coordinate{nx, ny}, newPath})
			}
		}
	}
	return []Coordinate{}
}

func getPath(c *gin.Context) {
	var req PathRequest

	if err := c.BindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid JSON"})
		return
	}

	path := bfs(req.Start, req.End)

	c.JSON(http.StatusOK, gin.H{
		"shortest_path": path,
		"steps":         len(path),
	})
}

func main() {
	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"*"},
		AllowMethods:     []string{"GET", "POST", "OPTIONS"},
		AllowHeaders:     []string{"Content-Type", "Origin", "Accept"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: false,
		MaxAge:           12 * time.Hour,
	}))

	r.GET("/", func(c *gin.Context) {
		c.JSON(200, gin.H{"message": "root"})
	})

	r.POST("/find-path", getPath)

	r.Run("localhost:8080")
}
