package transport

import (
	"CatShelter/core/domain"
	errors2 "CatShelter/core/errors"
	"CatShelter/internal/auth/service"
	"context"
	"encoding/json"
	"errors"
	"net/http"

	"go.uber.org/zap"
)

type Handlers struct {
	ctx     context.Context
	logger  *zap.Logger
	service Service
}

type Service interface {
	AddUser(user domain.User) error
	LoginUser(user domain.User) (string, error)
}

func NewHandler(ctx context.Context, logger *zap.Logger) *Handlers {
	serviceInterface, err := service.NewService(ctx, logger)
	if err != nil {
		panic(err)
	}
	return &Handlers{ctx: ctx, logger: logger, service: serviceInterface}
}

type authDTO struct {
	Password string `json:"password"`
	Name     string `json:"name"`
}
type errorDTO struct {
	Err string `json:"error"`
}

func (e *errorDTO) toString() string {
	bytes, err := json.MarshalIndent(e, "", "    ")
	if err != nil {
		panic(err)
	}
	return string(bytes)
}

func (h *Handlers) Register(w http.ResponseWriter, r *http.Request) {
	var register authDTO
	if err := json.NewDecoder(r.Body).Decode(&register); err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}
	user := domain.User{Password: []byte(register.Password), Name: register.Name}
	h.logger.Debug("creating user", zap.String("pas", string(user.Password)))
	if err := h.service.AddUser(user); err != nil {
		Err := errorDTO{Err: err.Error()}
		if errors.Is(err, errors2.ErrUserAlreadyExists) {
			http.Error(w, Err.toString(), http.StatusBadRequest)
			return
		}
		http.Error(w, Err.toString(), http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusCreated)
}

func (h *Handlers) Login(w http.ResponseWriter, r *http.Request) {
	var login authDTO
	if err := json.NewDecoder(r.Body).Decode(&login); err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}
	user := domain.User{Password: []byte(login.Password), Name: login.Name}
	token, err := h.service.LoginUser(user)
	if err != nil {
		Err := errorDTO{Err: err.Error()}
		h.logger.Error("", zap.Error(err))
		if errors.Is(err, errors2.ErrWrongNameOrPass) {
			http.Error(w, Err.toString(), http.StatusNotFound)
			return
		}
		http.Error(w, Err.toString(), http.StatusInternalServerError)
	}
	structToken := struct {
		TokenField string
	}{
		TokenField: token,
	}
	jsonToken, err := json.MarshalIndent(structToken, "", "   ")
	h.logger.Info("json token", zap.String("token", string(jsonToken)), zap.String("user", user.Name))
	if err != nil {
		h.logger.Error("failed to convert token", zap.Error(err))
		panic(err)
	}
	if _, err = w.Write(jsonToken); err != nil {
		h.logger.Error("failed to write http response", zap.Error(err))
	}
}
