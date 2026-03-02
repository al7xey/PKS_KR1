package main

import (
	server2 "CatShelter/internal/server"
	"context"
	"os"
	"os/signal"
	"strconv"
	"syscall"

	"github.com/joho/godotenv"
	"go.uber.org/zap"
)

func main() {
	if err := godotenv.Load(".env"); err != nil {
		panic("error to load .env")
	}
	
	// Validate SECRET env var
	if secret := os.Getenv("SECRET"); secret == "" {
		panic("SECRET environment variable is not set")
	}
	
	logger, err := zap.NewDevelopment()
	if err != nil {
		panic(err)
	}
	logger.Info(strconv.Itoa(os.Getpid()))
	ctx, _ := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	server := server2.NewServer(logger, context.Background(), ctx)
	if err := server.Run(); err == nil {
		logger.Info("shutdown sucessfully")
	}
}
