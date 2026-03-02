package errors

import "errors"

var ErrUserAlreadyExists = errors.New("User with such name already exists")
var ErrNoSuchUser = errors.New("No user with such name")

var ErrWrongNameOrPass = errors.New("Wrong name or password")
