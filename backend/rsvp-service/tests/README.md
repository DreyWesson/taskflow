Sure! Here's a clean, structured, and complete `README.md` that explains how to run the RSVP Service tests in all the ways you've asked about — including specific test targeting, coverage reports, and CI integration.

---

```markdown
# RSVP Service – Testing Guide

This guide explains how to run unit and integration tests for the RSVP Service. It includes instructions for using Docker, running specific tests, viewing coverage reports, and integrating with CI/CD pipelines.

---

## 📦 Prerequisites

Ensure the following tools are installed:

- **Docker** (v20 or later)
- **Docker Compose** (v2 or later)
- **Git**

---

## 🚀 Running All Tests in Docker

The application includes a `docker-compose.test.yml` file that defines a test-specific environment with:

- `api-test` – runs your app with the `npm test` command
- `postgres-test` – a dedicated PostgreSQL instance for testing

### ✅ To run all tests:

```bash
docker-compose -f docker-compose.test.yml up --build
```

This will:

1. Build the app in the `development` Docker stage
2. Wait for the test database to become healthy
3. Run your full test suite inside the container
4. Output the test results

---

## 🎯 Running Specific Tests

You can run specific test files or test patterns by overriding the command for `api-test`.

### 📁 Run a specific test file

```bash
docker-compose -f docker-compose.test.yml run --rm api-test npx jest tests/integration/user.test.js
```

### 🔍 Run tests by name (pattern match)

```bash
docker-compose -f docker-compose.test.yml run --rm api-test npx jest -t "should create a user"
```

### 📂 Run all tests in a directory

```bash
docker-compose -f docker-compose.test.yml run --rm api-test npx jest tests/integration
```

### 🎯 Combine file + name pattern

```bash
docker-compose -f docker-compose.test.yml run --rm api-test npx jest tests/integration/user.test.js -t "create"
```

---

## 📊 Test Coverage Reports

To run tests with coverage tracking:

```bash
docker-compose -f docker-compose.test.yml run --rm api-test npm run test:coverage
```

Then extract the report:

```bash
docker cp rsvp-service-api-test:/app/coverage ./coverage
open coverage/lcov-report/index.html  # macOS
```

---

## 🔁 Clean Up

To stop and remove all containers, networks, and volumes created during testing:

```bash
docker-compose -f docker-compose.test.yml down
```

To remove volumes specifically:

```bash
docker volume rm rsvp-service_postgres-test-data
```

---

## ⚙️ CI/CD Integration

To run tests in GitHub Actions:

```yaml
# .github/workflows/test.yml
name: Run Tests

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

      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          directory: ./coverage
```

---

## 🛠 Troubleshooting

### 🧱 Database Connection Issues

- Ensure the DB container is running:

```bash
docker ps | grep postgres-test
```

- Ping the DB from the app container:

```bash
docker exec rsvp-service-api-test ping postgres-test
```

- Check DB logs:

```bash
docker logs rsvp-service-postgres-test
```

---

### 🔐 Volume Permission Issues

```bash
docker-compose down
docker volume rm rsvp-service_postgres-test-data
docker-compose -f docker-compose.test.yml up --build
```

---

### 📦 Node Modules Not Installed Properly?

```bash
docker-compose -f docker-compose.test.yml build --no-cache api-test
docker-compose -f docker-compose.test.yml up
```

---

## 💡 Performance Tips

- Use Docker volume caching to speed up test runs.
- Mount `node_modules` locally only if necessary.
- Run only the test types you need (unit vs integration).
- Use `--rm` to auto-clean containers when running individual test commands.
- In CI, consider using a RAM disk for the database volume for faster performance.

---

## 📚 Additional Commands

| Purpose                      | Command Example |
|-----------------------------|-----------------|
| All tests                   | `docker-compose -f docker-compose.test.yml up --build` |
| Unit tests only             | `docker-compose -f docker-compose.test.yml run --rm api-test npm run test:unit` |
| Integration tests only      | `docker-compose -f docker-compose.test.yml run --rm api-test npm run test:integration` |
| Specific test file          | `docker-compose -f docker-compose.test.yml run --rm api-test npx jest path/to/file.js` |
| Pattern matching test names | `docker-compose -f docker-compose.test.yml run --rm api-test npx jest -t "pattern"` |
| Run tests in a folder       | `docker-compose -f docker-compose.test.yml run --rm api-test npx jest tests/integration` |

---

## 🧾 Conclusion

This test setup ensures consistent and isolated test environments using Docker. Whether you're running a full suite, targeting a single test, or setting up CI pipelines, this approach minimizes bugs related to environment differences and speeds up your development workflow.

---
```

Let me know if you'd like it in a downloadable format or tailored to a specific framework like Mocha or Vitest instead of Jest.