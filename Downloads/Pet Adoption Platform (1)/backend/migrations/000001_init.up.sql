BEGIN;
CREATE TABLE roles (
                       id SERIAL PRIMARY KEY,
                       name VARCHAR(255) NOT NULL
);

INSERT INTO roles(name) VALUES('user');
INSERT INTO roles(name) VALUES('seller');
INSERT INTO roles(name) VALUES('admin');

CREATE TABLE users (
                       id SERIAL PRIMARY KEY,
                       name VARCHAR(255) UNIQUE NOT NULL,
                       password_hash TEXT NOT NULL,
                       role INT DEFAULT 1,
                       phone VARCHAR(20),
                       email VARCHAR(255),
                       FOREIGN KEY (role) REFERENCES roles(id) ON DELETE CASCADE
);
COMMIT;