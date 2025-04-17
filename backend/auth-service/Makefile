# Makefile for Authentication Service

# Variables
SERVICE_NAME := auth-service
VERSION ?= $(shell git describe --tags --always --dirty)
DOCKER_REGISTRY ?= your-registry

# Docker commands
.PHONY: docker-build
docker-build:
	docker build -t $(SERVICE_NAME):$(VERSION) .

.PHONY: docker-push
docker-push:
	docker tag $(SERVICE_NAME):$(VERSION) $(DOCKER_REGISTRY)/$(SERVICE_NAME):$(VERSION)
	docker push $(DOCKER_REGISTRY)/$(SERVICE_NAME):$(VERSION)

# Docker Compose commands
.PHONY: up
up:
	docker-compose up -d

.PHONY: down
down:
	docker-compose down

.PHONY: logs
logs:
	docker-compose logs -f

.PHONY: restart
restart:
	docker-compose restart

# Development commands
.PHONY: dev
dev:
	npm run dev

.PHONY: install
install:
	npm ci

.PHONY: test
test:
	npm test

.PHONY: lint
lint:
	npm run lint

# Kubernetes commands
.PHONY: k8s-apply
k8s-apply:
	kubectl apply -f k8s/auth-configmap.yaml
	kubectl apply -f k8s/auth-secret.yaml
	kubectl apply -f k8s/auth-deployment.yaml
	kubectl apply -f k8s/auth-service.yaml
	kubectl apply -f k8s/auth-hpa.yaml

.PHONY: k8s-delete
k8s-delete:
	kubectl delete -f k8s/auth-hpa.yaml
	kubectl delete -f k8s/auth-service.yaml
	kubectl delete -f k8s/auth-deployment.yaml
	kubectl delete -f k8s/auth-secret.yaml
	kubectl delete -f k8s/auth-configmap.yaml

.PHONY: k8s-status
k8s-status:
	kubectl get all -l app=$(SERVICE_NAME)

# Database migrations
.PHONY: db-migrate
db-migrate:
	npx knex migrate:latest

.PHONY: db-rollback
db-rollback:
	npx knex migrate:rollback

.PHONY: db-seed
db-seed:
	npx knex seed:run

# Help command
.PHONY: help
help:
	@echo "Authentication Service Commands:"
	@echo "  make install         - Install dependencies"
	@echo "  make dev             - Start development server"
	@echo "  make test            - Run tests"
	@echo "  make lint            - Run linter"
	@echo "  make up              - Start Docker Compose services"
	@echo "  make down            - Stop Docker Compose services"
	@echo "  make logs            - View Docker Compose logs"
	@echo "  make restart         - Restart Docker Compose services"
	@echo "  make docker-build    - Build Docker image"
	@echo "  make docker-push     - Push Docker image to registry"
	@echo "  make k8s-apply       - Apply Kubernetes manifests"
	@echo "  make k8s-delete      - Delete Kubernetes resources"
	@echo "  make k8s-status      - Check Kubernetes resource status"
	@echo "  make db-migrate      - Run database migrations"
	@echo "  make db-rollback     - Rollback database migrations"
	@echo "  make db-seed         - Seed database"