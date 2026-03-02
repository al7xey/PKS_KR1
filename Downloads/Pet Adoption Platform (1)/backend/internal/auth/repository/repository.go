package repository

import (
	"CatShelter/core/domain"
	errors2 "CatShelter/core/errors"
	"context"
	"errors"
	"os"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"go.uber.org/zap"
)

type Repository struct {
	ctx    context.Context
	conn   *pgx.Conn
	logger *zap.Logger
}

func NewRepository(ctx context.Context, logger *zap.Logger) (*Repository, error) {
	conn, err := pgx.Connect(ctx, os.Getenv("CONN_STRING"))
	if err != nil {
		logger.Error("failed to connect to database", zap.Error(err))
		return nil, err
	}
	if err := conn.Ping(ctx); err != nil {
		logger.Error("failed to ping to database", zap.Error(err))
		return nil, err
	}
	return &Repository{ctx: ctx, conn: conn, logger: logger}, nil
}

type userModel struct {
	passHash []byte
	role     string
	name     string
}

func (r *Repository) AddUser(user domain.User) error {
	sqlQuery := `INSERT INTO users(name,password_hash) VALUES($1,$2)`

	_, err := r.conn.Exec(r.ctx, sqlQuery, user.Name, user.Password)
	if err != nil {
		var pgErr *pgconn.PgError
		if errors.As(err, &pgErr) {
			if pgErr.Code == "23505" {
				return errors2.ErrUserAlreadyExists
			}
		}
	}
	return nil
}
func (r *Repository) LoginUser(user domain.User) (domain.User, error) {
	sqlQuery := `
	SELECT password_hash,users.name,roles.name
	FROM users
	INNER JOIN roles
	ON roles.id = users.role	
	WHERE users.name = $1`
	row := r.conn.QueryRow(r.ctx, sqlQuery, user.Name)
	var model userModel
	if err := row.Scan(&model.passHash, &model.name, &model.role); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			r.logger.Warn("no such user", zap.String("userName", user.Name))
			return domain.User{}, errors2.ErrNoSuchUser
		}
		return domain.User{}, err
	}
	return domain.User{Name: model.name, Password: model.passHash, Role: model.role}, nil
}
