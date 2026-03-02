package server

import (
	"CatShelter/internal/auth/transport"
	"CatShelter/internal/listings"
	"context"
	"errors"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
	"go.uber.org/zap"
)

type Server struct {
	ctx              context.Context
	logger           *zap.Logger
	ctxByNotify      context.Context
	authHandlers     *transport.Handlers
	listingHandlers  *listings.Handlers
	listingRepository *listings.Repository
}

func NewServer(logger *zap.Logger, ctx context.Context, ctxByNotify context.Context) *Server {
	authHandlers := transport.NewHandler(ctx, logger)
	listingRepository := listings.NewRepository()
	listingHandlers := listings.NewHandlers(logger, listingRepository)
	
	return &Server{
		logger:           logger,
		ctx:              ctx,
		ctxByNotify:      ctxByNotify,
		authHandlers:     authHandlers,
		listingHandlers:  listingHandlers,
		listingRepository: listingRepository,
	}
}

func (s *Server) Run() error {
	router := mux.NewRouter()

	// Auth endpoints
	router.Path("/register").Methods("POST").HandlerFunc(s.authHandlers.Register)
	router.Path("/login").Methods("POST").HandlerFunc(s.authHandlers.Login)

	// Listings endpoints
	router.Path("/api/listings").Methods("GET").HandlerFunc(s.listingHandlers.GetListings)
	router.Path("/api/listings/{id}").Methods("GET").HandlerFunc(s.listingHandlers.GetListing)
	router.Path("/api/sellers/{id}/listings").Methods("GET").HandlerFunc(s.listingHandlers.GetSellerListings)

	// Users endpoints
	router.Path("/api/users").Methods("GET").HandlerFunc(s.listingHandlers.GetUsers)
	router.Path("/api/users/{id}").Methods("GET").HandlerFunc(s.listingHandlers.GetUser)

	// CORS configuration
	corsHandler := cors.New(cors.Options{
		AllowedOrigins:   []string{"http://localhost:5173", "http://localhost:3000", "*"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type", "Authorization"},
		ExposedHeaders:   []string{"Content-Type"},
		AllowCredentials: true,
		MaxAge:           300,
	}).Handler(router)

	server := http.Server{Addr: ":8080", Handler: corsHandler}

	go func() {
		if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			s.logger.Error("failed to start server", zap.Error(err))
		}
	}()

	<-s.ctxByNotify.Done()
	if err := server.Shutdown(s.ctx); err != nil {
		s.logger.Error("failed to shutdown serv", zap.Error(err))
		return err
	}
	return nil
}
