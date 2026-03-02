package listings

import (
	"CatShelter/core/domain"
	"sync"
	"time"
)

type Repository struct {
	mu       sync.RWMutex
	listings map[string]*domain.Listing
	users    map[string]*domain.User
}

func NewRepository() *Repository {
	repo := &Repository{
		listings: make(map[string]*domain.Listing),
		users:    make(map[string]*domain.User),
	}

	// Add mock data
	now := time.Now()
	
	// Mock users
	repo.users["1"] = &domain.User{
		ID:           "1",
		Name:         "Admin",
		Email:        "admin@example.com",
		Role:         "admin",
		Avatar:       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3",
		Status:       "active",
		RegisteredAt: now.AddDate(0, -6, 0),
	}
	
	repo.users["2"] = &domain.User{
		ID:           "2",
		Name:         "Sarah Chen",
		Email:        "sarah@example.com",
		Role:         "seller",
		Phone:        "+1-555-0002",
		Avatar:       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3",
		Status:       "active",
		RegisteredAt: now.AddDate(0, -4, 0),
	}
	
	repo.users["3"] = &domain.User{
		ID:           "3",
		Name:         "John Smith",
		Email:        "john@example.com",
		Role:         "seller",
		Phone:        "+1-555-0003",
		Avatar:       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3",
		Status:       "active",
		RegisteredAt: now.AddDate(0, -3, 0),
	}
	
	repo.users["4"] = &domain.User{
		ID:           "4",
		Name:         "Emily Johnson",
		Email:        "emily@example.com",
		Role:         "user",
		Avatar:       "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3",
		Status:       "active",
		RegisteredAt: now.AddDate(0, -2, 0),
	}
	
	repo.users["5"] = &domain.User{
		ID:           "5",
		Name:         "Alex Martinez",
		Email:        "alex@example.com",
		Role:         "user",
		Avatar:       "https://images.unsplash.com/photo-1507009335149-b640f9e5cb27?ixlib=rb-4.0.3",
		Status:       "active",
		RegisteredAt: now.AddDate(0, -1, 0),
	}

	// Mock listings
	repo.listings["1"] = &domain.Listing{
		ID:          "1",
		Name:        "Luna",
		Breed:       "Siamese",
		Color:       "Cream",
		Age:         24,
		Gender:      "female",
		Location:    "Moscow",
		Description: "Beautiful Siamese kitten with striking blue eyes",
		SellerID:    "2",
		CreatedAt:   now.AddDate(0, 0, -30),
		UpdatedAt:   now.AddDate(0, 0, -5),
		ImageURL:    "https://images.unsplash.com/photo-1567483536271-4b2ef25924d4?ixlib=rb-4.0.3&w=400",
		Status:      "active",
		Traits:      []string{"playful", "affectionate", "quiet"},
	}
	
	repo.listings["2"] = &domain.Listing{
		ID:          "2",
		Name:        "Whiskers",
		Breed:       "Maine Coon",
		Color:       "Orange Tabby",
		Age:         36,
		Gender:      "male",
		Location:    "Saint Petersburg",
		Description: "Friendly Maine Coon mix seeking loving home",
		SellerID:    "3",
		CreatedAt:   now.AddDate(0, 0, -25),
		UpdatedAt:   now.AddDate(0, 0, -10),
		ImageURL:    "https://images.unsplash.com/photo-1515133582755-433e37297818?ixlib=rb-4.0.3&w=400",
		Status:      "active",
		Traits:      []string{"friendly", "social", "cuddly"},
	}
	
	repo.listings["3"] = &domain.Listing{
		ID:          "3",
		Name:        "Shadow",
		Breed:       "Black Domestic Shorthair",
		Color:       "Black",
		Age:         48,
		Gender:      "male",
		Location:    "Moscow",
		Description: "Playful black cat with charming personality",
		SellerID:    "2",
		CreatedAt:   now.AddDate(0, 0, -20),
		UpdatedAt:   now.AddDate(0, 0, -3),
		ImageURL:    "https://images.unsplash.com/photo-1529778873920-4da0926926c5?ixlib=rb-4.0.3&w=400",
		Status:      "active",
		Traits:      []string{"playful", "energetic", "curious"},
	}
	
	repo.listings["4"] = &domain.Listing{
		ID:          "4",
		Name:        "Mittens",
		Breed:       "Tuxedo Mix",
		Color:       "Black and White",
		Age:         12,
		Gender:      "female",
		Location:    "Kazan",
		Description: "Adorable kitten full of energy and curiosity",
		SellerID:    "3",
		CreatedAt:   now.AddDate(0, 0, -15),
		UpdatedAt:   now.AddDate(0, 0, -2),
		ImageURL:    "https://images.unsplash.com/photo-1574158622682-e40e69881006?ixlib=rb-4.0.3&w=400",
		Status:      "active",
		Traits:      []string{"kitten", "playful", "sociable"},
	}
	
	repo.listings["5"] = &domain.Listing{
		ID:          "5",
		Name:        "Ginger",
		Breed:       "Ginger Tabby",
		Color:       "Orange",
		Age:         60,
		Gender:      "male",
		Location:    "Moscow",
		Description: "Mature, calm cat perfect for families",
		SellerID:    "2",
		CreatedAt:   now.AddDate(0, 0, -10),
		UpdatedAt:   now.AddDate(0, 0, -1),
		ImageURL:    "https://images.unsplash.com/photo-1606214174585-fe31582dc1d7?ixlib=rb-4.0.3&w=400",
		Status:      "active",
		Traits:      []string{"calm", "gentle", "family-friendly"},
	}
	
	repo.listings["6"] = &domain.Listing{
		ID:          "6",
		Name:        "Snowball",
		Breed:       "White Persian",
		Color:       "White",
		Age:         24,
		Gender:      "female",
		Location:    "Novosibirsk",
		Description: "Elegant white cat with luxurious coat",
		SellerID:    "3",
		CreatedAt:   now.AddDate(0, 0, -5),
		UpdatedAt:   now.Now(),
		ImageURL:    "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?ixlib=rb-4.0.3&w=400",
		Status:      "active",
		Traits:      []string{"elegant", "pristine", "luxurious"},
	}

	return repo
}

// Listings
func (r *Repository) GetListings() []*domain.Listing {
	r.mu.RLock()
	defer r.mu.RUnlock()

	listings := make([]*domain.Listing, 0, len(r.listings))
	for _, listing := range r.listings {
		listings = append(listings, listing)
	}
	return listings
}

func (r *Repository) GetListing(id string) *domain.Listing {
	r.mu.RLock()
	defer r.mu.RUnlock()

	return r.listings[id]
}

func (r *Repository) GetListingsBySeller(sellerID string) []*domain.Listing {
	r.mu.RLock()
	defer r.mu.RUnlock()

	var listings []*domain.Listing
	for _, listing := range r.listings {
		if listing.SellerID == sellerID {
			listings = append(listings, listing)
		}
	}
	return listings
}

func (r *Repository) SaveListing(listing *domain.Listing) {
	r.mu.Lock()
	defer r.mu.Unlock()

	r.listings[listing.ID] = listing
}

// Users
func (r *Repository) GetUser(id string) *domain.User {
	r.mu.RLock()
	defer r.mu.RUnlock()

	return r.users[id]
}

func (r *Repository) GetUsers() []*domain.User {
	r.mu.RLock()
	defer r.mu.RUnlock()

	users := make([]*domain.User, 0, len(r.users))
	for _, user := range r.users {
		users = append(users, user)
	}
	return users
}

func (r *Repository) SaveUser(user *domain.User) {
	r.mu.Lock()
	defer r.mu.Unlock()

	r.users[user.ID] = user
}
