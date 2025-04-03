

# Authentication Service

A secure, scalable authentication service built with Node.js, Express, PostgreSQL, and Redis.

## Features

- User registration and login
- JWT authentication with access and refresh tokens
- Email verification
- Password reset
- Role-based access control
- Multi-factor authentication
- Session management
- Rate limiting and brute force protection
- Comprehensive security measures
- Swagger API documentation
- Dockerized development environment
- Kubernetes deployment ready

## Getting Started

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/)
- [Node.js](https://nodejs.org/) (v16+)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Development Setup with Docker

The easiest way to get started is using Docker Compose, which sets up PostgreSQL, Redis, and the authentication service:

```bash
# Clone the repository
git clone https://github.com/yourusername/authentication-service.git
cd authentication-service

# Start all services with Docker Compose
make up

# View logs
make logs
```

This will start the service at [http://localhost:3000](http://localhost:3000) with the API documentation available at [http://localhost:3000/api-docs](http://localhost:3000/api-docs).

### Local Development without Docker

If you prefer to run the service directly on your host:

```bash
# Install dependencies
npm install

# Make sure PostgreSQL and Redis are running with correct credentials
# You can update the config in config/index.js or use environment variables

# Start the development server
npm run dev
```

## Environment Variables

The service can be configured using environment variables. See `config/index.js` for all options. Key environment variables include:

- `NODE_ENV`: Environment (development, test, production)
- `PORT`: Port for the service to listen on
- `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`: PostgreSQL connection details
- `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`: Redis connection details
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`: JWT signing secrets
- Various security settings (rate limiting, CSRF, etc.)

## API Documentation

The API is documented using OpenAPI/Swagger. When running in development mode, you can access the documentation at `/api-docs`.

## Docker and Kubernetes

### Docker

A Dockerfile is provided to build a container image:

```bash
# Build the Docker image
make docker-build

# Push to a registry (set DOCKER_REGISTRY first)
make docker-push
```

### Kubernetes

Kubernetes manifests are provided in the `kubernetes/` directory:

```bash
# Apply Kubernetes manifests
make k8s-apply

# Check deployment status
make k8s-status

# Remove deployment
make k8s-delete
```

## Testing

```bash
# Run unit tests
npm test

# Run integration tests
npm run test:integration

# Run linting
npm run lint
```

## Security Features

This authentication service implements numerous security best practices:

- Secure password hashing using bcrypt
- JWT tokens with proper expiration
- HTTP-only, secure cookies
- CSRF protection
- Rate limiting
- Input sanitization
- SQL injection protection
- XSS protection
- Content Security Policy
- Brute force protection
- IP-based blocking
- Comprehensive logging

## Project Structure

```
.
├── docs/                  # API documentation
├── kubernetes/            # Kubernetes manifests
├── logs/                  # Application logs
├── scripts/               # Utility scripts
├── src/
│   ├── config/            # Configuration
│   ├── controllers/       # API controllers
│   ├── db/                # Database connections
│   ├── middlewares/       # Express middlewares
│   │   ├── auth/          # Authentication middlewares
│   │   ├── security/      # Security middlewares
│   │   └── validation/    # Validation middlewares
│   ├── models/            # Data models
│   ├── routes/            # API routes
│   ├── services/          # Business logic services
│   ├── utils/             # Utility functions
│   ├── app.js             # Express application setup
│   └── server.js          # Server entry point
├── tests/                 # Tests
│   ├── unit/              # Unit tests
│   └── integration/       # Integration tests
├── .dockerignore          # Docker ignore file
├── .env.example           # Example environment variables
├── .gitignore             # Git ignore file
├── docker-compose.yml     # Docker Compose configuration
├── Dockerfile             # Docker build configuration
├── Makefile               # Development commands
├── package.json           # Dependencies and scripts
└── README.md              # Project documentation
```

## Database Schema

The PostgreSQL database includes the following tables:

- `users`: User accounts
- `roles`: User roles (admin, user, etc.)
- `permissions`: Granular permissions
- `user_roles`: Many-to-many relationship between users and roles
- `role_permissions`: Many-to-many relationship between roles and permissions
- `refresh_tokens`: JWT refresh tokens
- `verification_tokens`: Email verification and password reset tokens
- `security_events`: Security audit log
- `mfa_settings`: Multi-factor authentication settings

## Making Changes

### Adding New Endpoints

1. Create a new route file in `src/routes/` if necessary
2. Implement the controller logic in `src/controllers/`
3. Add business logic in `src/services/`
4. Update the Swagger documentation in `docs/`

### Database Migrations

Database migrations are handled using Knex:

```bash
# Create a new migration
npx knex migrate:make migration_name

# Run migrations
make db-migrate

# Rollback migrations
make db-rollback
```

## Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/xyz`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -am 'Add xyz feature'`)
6. Push to the branch (`git push origin feature/xyz`)
7. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Express.js](https://expressjs.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Redis](https://redis.io/)
- [Swagger/OpenAPI](https://swagger.io/)
- [JWT](https://jwt.io/)











Docker, Docker Compose, and Kubernetes Setup Guide
I've created a comprehensive containerization and orchestration setup for your authentication service. Here's what I've implemented:
Docker and Docker Compose Setup

Dockerfile: A production-ready Docker image configuration that:

Uses Node.js Alpine for minimal image size
Properly handles dependencies installation
Configures security best practices


docker-compose.yml: A complete development environment with:

Your authentication service
PostgreSQL database with persistent storage
Redis for session storage and rate limiting
Proper networking between services
Environment variable configuration


Database Initialization:

SQL initialization script to create database tables
Default roles and permissions setup
Indexes for performance optimization


Development Tools:

.dockerignore file to keep images small
Makefile for convenient command shortcuts



Kubernetes Configuration
For production deployment, I've created Kubernetes manifests:

Deployment:

Multiple replicas for high availability
Resource limits and requests
Rolling update strategy
Security context settings
Health probes


Service:

Internal ClusterIP for secure communication
Proper port configuration


Configuration:

ConfigMap for non-sensitive configuration
Secret for sensitive data (passwords, tokens)
Environment variable mapping


Autoscaling:

Horizontal Pod Autoscaler (HPA)
CPU and memory-based scaling
Customized scaling behavior


Health Checks:

Readiness probe for availability
Liveness probe for self-healing
Detailed health endpoints for monitoring



Key Benefits

Development/Production Parity: Same environment everywhere
Scalability: Easily scale with increasing load
High Availability: Multiple replicas and self-healing
Security: Proper secrets management
Resource Efficiency: Appropriate resource allocation
Easy Operations: Common commands in the Makefile

Getting Started

For local development:
```
    make up
```

For Kubernetes deployment:
```
    make docker-build
    make docker-push
    make k8s-apply
```