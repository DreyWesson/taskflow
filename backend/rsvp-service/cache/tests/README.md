Sure! Here's a more polished and cohesive version of your `README.md` that improves flow, organization, and readability while preserving all content:

---

# RSVP Service – Testing Guide

This guide provides clear instructions for running unit and integration tests for the RSVP Service application. It includes steps for testing in a Docker environment, configuring a dedicated test setup, and integrating tests into CI/CD pipelines.

---

## 📋 Prerequisites

Ensure the following tools are installed before proceeding:

- **Docker** (v20+)
- **Docker Compose** (v2+)
- **Git**

---

## 🧪 Running Tests in Docker

### Option 1: Use the Default Docker Setup

The RSVP Service is already configured for Docker. You can run tests directly in the container using the provided `Dockerfile` and `docker-compose.yml`.

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-repo/rsvp-service.git
   cd rsvp-service
   ```

2. **Build and start the containers:**

   ```bash
   docker-compose up -d
   ```

   This launches the application and PostgreSQL containers.

3. **Run tests inside the container:**

   ```bash
   # All tests
   docker exec rsvp-service-api npm test

   # Unit tests only
   docker exec rsvp-service-api npm run test:unit

   # Integration tests only
   docker exec rsvp-service-api npm run test:integration

   # Tests with coverage report
   docker exec rsvp-service-api npm run test:coverage
   ```

---

### Option 2: Use a Dedicated Testing Environment

You can isolate the test environment by creating a separate Docker Compose setup.

1. **Create `docker-compose.test.yml`:**

   ```yaml
   version: '3'
   services:
     api-test:
       build:
         context: .
         dockerfile: Dockerfile
         target: development
       container_name: rsvp-service-api-test
       depends_on:
         postgres-test:
           condition: service_healthy
       environment:
         - NODE_ENV=test
         - PORT=3000
         - DB_HOST=postgres-test
         - DB_PORT=5432
         - DB_NAME=rsvp_service_test
         - DB_USER=postgres
         - DB_PASSWORD=postgres
         - LOG_LEVEL=debug
       volumes:
         - ./:/app
         - /app/node_modules
       networks:
         - rsvp-test-network
       command: npm test

     postgres-test:
       image: postgres:15-alpine
       container_name: rsvp-service-postgres-test
       environment:
         - POSTGRES_DB=rsvp_service_test
         - POSTGRES_USER=postgres
         - POSTGRES_PASSWORD=postgres
         - PGDATA=/var/lib/postgresql/data/pgdata
       volumes:
         - postgres-test-data:/var/lib/postgresql/data
       networks:
         - rsvp-test-network
       healthcheck:
         test: ["CMD-SHELL", "pg_isready -U postgres -d rsvp_service_test"]
         interval: 5s
         timeout: 5s
         retries: 5
         start_period: 10s

   networks:
     rsvp-test-network:
       driver: bridge

   volumes:
     postgres-test-data:
   ```

2. **Run tests using the test-specific configuration:**

   ```bash
   docker-compose -f docker-compose.test.yml up --build
   ```

---

## 🔁 CI/CD Integration with GitHub Actions

You can automate testing using GitHub Actions:

1. **Create `.github/workflows/test.yml`:**

   ```yaml
   name: Test

   on:
     push:
       branches: [ main, develop ]
     pull_request:
       branches: [ main, develop ]

   jobs:
     test:
       runs-on: ubuntu-latest

       steps:
         - uses: actions/checkout@v3

         - name: Run tests in Docker
           run: |
             docker-compose -f docker-compose.test.yml up --build --abort-on-container-exit

         - name: Extract test coverage
           run: |
             docker cp rsvp-service-api-test:/app/coverage ./coverage

         - name: Upload coverage reports
           uses: codecov/codecov-action@v3
           with:
             directory: ./coverage
   ```

---

## 🛠️ Troubleshooting

### Database Connection Problems

- **Verify container is running:**
  ```bash
  docker ps | grep postgres-test
  ```

- **Test connectivity between containers:**
  ```bash
  docker exec rsvp-service-api-test ping postgres-test
  ```

- **Check database logs:**
  ```bash
  docker logs rsvp-service-postgres-test
  ```

### Volume Permission Issues

```bash
docker-compose down
docker volume rm rsvp-service_postgres-test-data
docker-compose -f docker-compose.test.yml up --build
```

### Node Modules Not Installed Properly

```bash
docker-compose -f docker-compose.test.yml build --no-cache api-test
docker-compose -f docker-compose.test.yml up
```

---

## 📈 Accessing Coverage Reports

To retrieve the coverage report:

```bash
mkdir -p coverage
docker cp rsvp-service-api-test:/app/coverage ./coverage
open coverage/lcov-report/index.html
```

---

## ⚡ Optimizing Performance

- Mount `node_modules` to avoid repeated installs
- Use volume caching for PostgreSQL data
- Limit test scope (e.g., run unit tests only)
- Use a RAM disk for PostgreSQL in CI for faster runs

---

## 🎯 Running Specific Tests

### Run a Specific Test File

```bash
docker exec rsvp-service-api npx jest tests/integration/organization.test.js
```

### Run Tests by Name Pattern

```bash
docker exec rsvp-service-api npx jest -t "organization"
docker exec rsvp-service-api npx jest -t "should create a new organization"
```

### Run Tests in a Directory

```bash
docker exec rsvp-service-api npx jest tests/integration
```

### Use `--testPathPattern`

```bash
docker exec rsvp-service-api npx jest --testPathPattern=organization
```

### Combine Options

```bash
docker exec rsvp-service-api npx jest tests/integration/organization.test.js -t "create"
```

---

## ✅ Conclusion

Running your tests in Docker ensures a consistent, reproducible environment for local development, CI pipelines, and production debugging. This approach eliminates environment-related issues and improves collaboration across teams.

---
