include .env
export



postgres-run:
	docker run -d -e POSTGRES_PASSWORD=password -p 5432:5432 -v ./out/db:/var/lib/postgresql postgres:18-bookworm

migrate-up:
	migrate -path migrations -database "${CONN_STRING}" up