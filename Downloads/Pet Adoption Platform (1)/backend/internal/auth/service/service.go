package service

import (
	"CatShelter/core/domain"
	errors2 "CatShelter/core/errors"
	"CatShelter/internal/auth/repository"
	"context"
	"errors"
	"fmt"

	"go.uber.org/zap"
	"golang.org/x/crypto/bcrypt"
)

type Service struct {
	logger  *zap.Logger
	storage storage
}

func NewService(ctx context.Context, logger *zap.Logger) (*Service, error) {
	repo, err := repository.NewRepository(ctx, logger)
	if err != nil {
		logger.Error("failed to create database", zap.Error(err))
		return nil, err
	}
	return &Service{storage: repo, logger: logger}, nil
}

type storage interface {
	AddUser(user domain.User) error
	LoginUser(user domain.User) (domain.User, error)
}

func (s *Service) AddUser(user domain.User) error {
	hash, err := bcrypt.GenerateFromPassword(user.Password, bcrypt.DefaultCost)
	if err != nil {
		s.logger.Error("failed to hash password", zap.Error(err))
		return err
	}
	newUser := domain.User{Name: user.Name, Password: hash, Role: "", Phone: "", Email: ""}
	fmt.Println(newUser)
	if err = s.storage.AddUser(newUser); err != nil {
		if errors.Is(err, errors2.ErrUserAlreadyExists) {
			return errors2.ErrUserAlreadyExists
		}
		return err
	}
	return nil
}

func (s *Service) LoginUser(user domain.User) (string, error) {
	userDB, err := s.storage.LoginUser(user)
	if err != nil {
		if errors.Is(err, errors2.ErrNoSuchUser) {
			return "", errors2.ErrWrongNameOrPass
		}
	}
	if err = bcrypt.CompareHashAndPassword(userDB.Password, user.Password); err != nil {
		return "", errors2.ErrWrongNameOrPass
	}
	token, err := NewToken(domain.User{Name: userDB.Name, Role: userDB.Role, Password: userDB.Password})
	s.logger.Info("Generated token", zap.String("token", token), zap.String("user", userDB.Name))
	if err != nil {
		return "", err
	}
	return token, nil
}
