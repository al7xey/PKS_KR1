package listings

import (
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"go.uber.org/zap"
)

type Handlers struct {
	logger     *zap.Logger
	repository *Repository
}

func NewHandlers(logger *zap.Logger, repository *Repository) *Handlers {
	return &Handlers{
		logger:     logger,
		repository: repository,
	}
}

// GET /api/listings
func (h *Handlers) GetListings(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	
	listings := h.repository.GetListings()
	
	if err := json.NewEncoder(w).Encode(listings); err != nil {
		h.logger.Error("failed to encode listings", zap.Error(err))
		http.Error(w, `{"error":"failed to encode listings"}`, http.StatusInternalServerError)
	}
}

// GET /api/listings/:id
func (h *Handlers) GetListing(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	
	vars := mux.Vars(r)
	id := vars["id"]
	
	listing := h.repository.GetListing(id)
	if listing == nil {
		http.Error(w, `{"error":"listing not found"}`, http.StatusNotFound)
		return
	}
	
	if err := json.NewEncoder(w).Encode(listing); err != nil {
		h.logger.Error("failed to encode listing", zap.Error(err))
		http.Error(w, `{"error":"failed to encode listing"}`, http.StatusInternalServerError)
	}
}

// GET /api/sellers/:id/listings
func (h *Handlers) GetSellerListings(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	
	vars := mux.Vars(r)
	sellerID := vars["id"]
	
	listings := h.repository.GetListingsBySeller(sellerID)
	
	if err := json.NewEncoder(w).Encode(listings); err != nil {
		h.logger.Error("failed to encode listings", zap.Error(err))
		http.Error(w, `{"error":"failed to encode listings"}`, http.StatusInternalServerError)
	}
}

// GET /api/users/:id
func (h *Handlers) GetUser(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	
	vars := mux.Vars(r)
	id := vars["id"]
	
	user := h.repository.GetUser(id)
	if user == nil {
		http.Error(w, `{"error":"user not found"}`, http.StatusNotFound)
		return
	}
	
	if err := json.NewEncoder(w).Encode(user); err != nil {
		h.logger.Error("failed to encode user", zap.Error(err))
		http.Error(w, `{"error":"failed to encode user"}`, http.StatusInternalServerError)
	}
}

// GET /api/users
func (h *Handlers) GetUsers(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	
	users := h.repository.GetUsers()
	
	if err := json.NewEncoder(w).Encode(users); err != nil {
		h.logger.Error("failed to encode users", zap.Error(err))
		http.Error(w, `{"error":"failed to encode users"}`, http.StatusInternalServerError)
	}
}
