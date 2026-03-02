package domain

import "time"

type User struct {
	ID           string    `json:"id"`
	Name         string    `json:"name"`
	Password     []byte    `json:"-"`
	Role         string    `json:"role"`
	Phone        string    `json:"phone"`
	Email        string    `json:"email"`
	Avatar       string    `json:"avatar"`
	Status       string    `json:"status"`
	RegisteredAt time.Time `json:"registeredAt"`
}

type Listing struct {
	ID        string    `json:"id"`
	Name      string    `json:"name"`
	Breed     string    `json:"breed"`
	Color     string    `json:"color"`
	Age       int       `json:"age"`
	Gender    string    `json:"gender"`
	Location  string    `json:"location"`
	Description string `json:"description"`
	SellerID  string    `json:"sellerId"`
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
	ImageURL  string    `json:"image"`
	Status    string    `json:"status"`
	Traits    []string  `json:"traits,omitempty"`
}
