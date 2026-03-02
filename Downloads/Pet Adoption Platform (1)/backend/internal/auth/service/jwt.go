package service

import (
	"CatShelter/core/domain"
	"os"

	"github.com/golang-jwt/jwt"
)

func NewToken(user domain.User) (string, error) {
	token := jwt.New(jwt.SigningMethodHS256)

	claims := token.Claims.(jwt.MapClaims)

	claims["name"] = user.Name
	//claims["email"] = user.Email
	claims["role"] = user.Role
	//claims["phone"] = user.Phone

	tokenString, err := token.SignedString([]byte(os.Getenv("SECRET")))
	if err != nil {
		return "", err
	}
	return tokenString, nil
}
