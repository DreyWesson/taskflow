# RSVP Service

A flexible RSVP microservice that integrates with a QR code service for event management.

## Features

- Accept RSVP data from multiple sources:
  - Direct form submissions
  - Third-party forms (Google Forms, Typeform, etc. via webhooks)
  - Batch imports (Excel, CSV)
- Integration with QR code service for guest check-in
- Support for various RSVP workflows (accept, decline, maybe)
- Tracking of additional guest information (meal preferences, plus-ones, etc.)
- Admin operations for batch processing

## Tech Stack

- Node.js/Express backend
- PostgreSQL database
- Redis for caching and rate limiting
- Docker for containerization

## Architecture

The RSVP service follows a microservice architecture with the following components:

1. **Data Ingestion Layer** - Adapters for different input sources (CSV, Excel, forms)
2. **Core RSVP Processing Module** - Business logic for handling RSVP operations
3. **QR Service Integration** - Communication with the QR service
4. **RESTful API** - Endpoints for client applications
5. **Admin API** - Endpoints for batch operations

## Setup and Installation

### Prerequisites

- Node.js v16+
- PostgreSQL
- Redis
- Docker (optional)

### Local Development

1. Clone the repository
```
git clone https://github.com/your-org/rsvp-service.git
cd rsvp-service
```

2. Install dependencies
```
npm install
```

3. Create a `.env` file based on `.env.example`
```
cp .env.example .env
```

4. Update the environment variables in `.env` with your configuration

5. Start the development server
```
npm run dev
```

### Docker Deployment

1. Build and start the containers
```
docker-compose up -d
```

2. Check the logs
```
docker-compose logs -f rsvp-service
```

## API Documentation

### RSVP Endpoints

- `POST /api/events/:eventId/rsvp` - Submit a new RSVP
- `PUT /api/events/:eventId/guests/:guestId/rsvp` - Update an existing RSVP
- `GET /api/events/:eventId/guests/:guestId/rsvp` - Get RSVP details for a guest
- `GET /api/qr/:qrCodeId/verify` - Verify a QR code
- `POST /api/events/:eventId/webhooks/:source` - Process webhook from third-party form
- `GET /api/events/:eventId/stats` - Get event statistics

### Admin Endpoints

- `POST /api/admin/events/:eventId/import/csv` - Import guests from CSV
- `POST /api/admin/events/:eventId/import/excel` - Import guests from Excel
- `POST /api/admin/excel/sheets` - Get Excel sheet names
- `POST /api/admin/file/preview` - Get file preview
- `POST /api/admin/events/:eventId/webhooks` - Configure webhook
- `GET /api/admin/events/:eventId/webhooks` - List webhook configurations
- `POST /api/admin/events/:eventId/regenerate-qr` - Regenerate QR codes for an event
- `GET /api/admin/events/:eventId/import-logs` - Get import logs

## License

This project is licensed under the MIT License - see the LICENSE file for details.




# RSVP Service Microservice Architecture

This document outlines the architecture of the RSVP Service and its integration with other microservices.

## Overall System Architecture

The complete system consists of three primary microservices:

1. **RSVP Service** - Handles guest registration, RSVP processing, and event management
2. **QR Code Service** - Manages QR code generation, validation, and tracking
3. **Auth Service** - Provides centralized authentication, authorization, and user management

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│                 │     │                 │     │                 │
│   RSVP Service  │────▶│   QR Service    │     │   Auth Service  │
│                 │◀────│                 │     │                 │
└────────┬────────┘     └─────────────────┘     └────────▲────────┘
         │                                               │
         └───────────────────────────────────────────────┘
                             Integration
```

## Service Boundaries

Each service is responsible for its own domain:

### RSVP Service
- Event creation and management
- Guest registration and RSVP tracking
- Data import/export
- Webhook integrations for third-party forms
- Storing references to QR codes

### QR Code Service
- QR code generation based on parameters
- QR code validation and verification
- QR code rendering and formatting
- Maintaining QR code data

### Auth Service
- User authentication and token issuance
- Permission management
- Role-based access control
- Token validation

## Database Isolation

Each service maintains its own database:

- **RSVP Service Database**: Stores events, guests, RSVPs, and references to QR codes
- **QR Service Database**: Stores QR code data, templates, and usage statistics
- **Auth Service Database**: Stores users, roles, permissions, and audit logs

## Communication Patterns

Services communicate through well-defined APIs:

1. **Synchronous API calls**:
   - RSVP Service → QR Service: For QR code generation and verification
   - RSVP Service → Auth Service: For token validation and permission checks

2. **Data References**:
   - The RSVP Service stores references to entities in other services (e.g., QR codes) but not the complete data

## Data Consistency

To maintain data consistency across service boundaries:

1. **Transactional Boundaries**:
   - Transactions do not span across services
   - Each service is responsible for its own data integrity

2. **Eventual Consistency**:
   - When creating a guest with a QR code, we first complete the guest transaction
   - Then asynchronously request QR code generation
   - If QR generation fails, we retry or alert administrators

## Authentication Flow

1. Users authenticate with the Auth Service and receive a JWT token
2. This token is included in requests to the RSVP Service
3. The RSVP Service validates this token with the Auth Service
4. Permissions in the token determine what actions the user can perform

## Error Handling Across Services

1. **Circuit Breaking**: Services detect when downstream services are unavailable and fail gracefully
2. **Retries**: Automatic retries for transient failures in service communication
3. **Fallbacks**: When the QR or Auth service is unavailable, appropriate fallback behaviors are defined

## Deployment Considerations

Each service can be deployed and scaled independently:

- **Containerization**: All services are containerized using Docker
- **Orchestration**: Services can be deployed on Kubernetes or similar platforms
- **Service Discovery**: Services locate each other through configuration or service discovery
- **Environment Separation**: Clean separation of development, testing, and production environments







# Multi-Tenant RSVP Microservice

A robust, multi-tenant RSVP microservice built with Node.js, Express, TypeScript, and PostgreSQL. This service is designed with a focus on scalability, maintainability, and extensibility.

## Features

- **Multi-Tenant Architecture**: Isolates data between different organizations
- **RESTful API**: Clean API design with proper error handling
- **PostgreSQL Database**: With Sequelize ORM for data management
- **TypeScript**: For type safety and better developer experience
- **Docker Support**: Easy deployment with Docker and docker-compose
- **Modular Design**: Separation of concerns for better maintainability

## Project Structure

The project follows a clean, modular structure:

- **config**: Configuration files for the application
- **controllers**: Request handlers for API endpoints
- **integrations**: Placeholder for future external service integrations
- **middleware**: Express middleware for authentication, tenant isolation, etc.
- **models**: Sequelize models for database entities
- **repositories**: Data access layer for database operations
- **routes**: API route definitions
- **services**: Business logic layer
- **types**: TypeScript type definitions
- **utils**: Utility functions

## Prerequisites

- Node.js (v16+)
- npm or yarn
- PostgreSQL (v12+) or Docker

## Getting Started

### Using Docker (Recommended)

1. Clone the repository
2. Run the following command to start the service with PostgreSQL:
   ```bash
   docker-compose up
   ```

### Manual Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`
4. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Event Endpoints

- **GET /api/events/:eventSlug** - Get event details

### Guest Endpoints

- **GET /api/events/:eventSlug/guests** - List guests for an event

### RSVP Endpoints

- **POST /api/events/:eventSlug/rsvp** - Submit a new RSVP
- **PUT /api/events/:eventSlug/rsvp/:guestId** - Update an existing RSVP

## Multi-Tenancy Design

The service implements multi-tenancy at the organization level:

1. Each event belongs to an organization (tenant)
2. The eventSlug in API requests is used to resolve the tenant context
3. All database queries are automatically scoped to the current tenant
4. Middleware ensures proper tenant isolation

## Future Extensions

The service is designed to be extended with:

1. Authentication and authorization
2. QR code generation for invitations
3. Email notifications
4. Guest import functionality
5. Admin dashboard
6. Event analytics

## Development

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

### Building for Production

```bash
npm run build
```

## Deployment

For production deployment:

1. Build the Docker image:
   ```bash
   docker build -t rsvp-service .
   ```

2. Run the container:
   ```bash
   docker run -p 3000:3000 -e NODE_ENV=production -e DB_HOST=your-db-host [other env vars] rsvp-service
   ```

## License

MIT





















# RSVP Service Architecture Analysis

## Overview

The RSVP Service is a well-designed, multi-tenant REST API for managing events, guests, and RSVPs. This document analyzes the architecture and the integration tests we've created to ensure system functionality and reliability.

## Architecture Evaluation

### Strengths

1. **Clean Layered Architecture**:
   - The codebase follows a well-structured layered architecture:
   - Routes → Controllers → Services → Repositories → Models
   - Each layer has a clear responsibility and interfaces well with adjacent layers

2. **Multi-tenant Design**:
   - Strong isolation between tenants (organizations)
   - RequestContext using AsyncLocalStorage for tenant context propagation
   - Tenant middleware for resolving and enforcing tenant boundaries

3. **Validation**:
   - Comprehensive validation using Joi schemas
   - Consistent validation across all endpoints
   - Good error messages and error response formatting

4. **Error Handling**:
   - Well-designed error hierarchy with specific error classes
   - Consistent error handling across all endpoints
   - Proper status codes and error formatting

5. **Repository Pattern**:
   - Repositories abstract data access
   - Tenant scoping at the repository level for data isolation
   - Reusable query methods for common data access patterns

6. **Service Layer**:
   - Business logic encapsulation in services
   - Consistent transaction handling
   - Reusable base service with common methods

7. **Middleware**:
   - Well-designed middleware pipeline
   - SecurityMiddleware for XSS protection and rate limiting
   - TenantMiddleware for tenant resolution and access control
   - Validation middleware for request payload validation

8. **Documentation**:
   - Swagger documentation for all endpoints
   - Consistent API response format
   - Well-structured code comments

### Areas for Improvement

1. **Caching Strategy**:
   - No evident caching strategy for frequently accessed data
   - Consider implementing cache for organizations, events, and other relatively static data

2. **Rate Limiting**:
   - Global rate limiting is implemented, but tenant-specific limits may be needed
   - Consider rate limiting based on tenant tier/subscription

3. **Query Optimization**:
   - Complex queries for filtering and pagination might benefit from optimization
   - Database indexes should be reviewed for frequently filtered fields

4. **Background Processing**:
   - Consider moving long-running tasks (like bulk imports) to background jobs

5. **Event-driven Architecture**:
   - Consider implementing an event-driven architecture for decoupling services
   - Publish events for important state changes (e.g., RSVP submitted, guest added)

6. **API Versioning Strategy**:
   - While there's an API prefix with version, a more comprehensive versioning strategy may be needed for future changes

## Integration Tests Assessment

### Test Coverage

The integration tests we've created provide comprehensive coverage of the application:

1. **Endpoint Coverage**: All REST endpoints are tested for:
   - Success cases with valid inputs
   - Error cases with invalid inputs
   - Edge cases and boundary conditions

2. **Multi-tenant Testing**: Tests verify that:
   - Tenant context is properly propagated
   - Tenants can only access their own data
   - Tenant middleware enforces boundaries

3. **Validation Testing**: Tests verify that:
   - Input validation works correctly
   - Validation errors return appropriate status codes and messages
   - Required fields are enforced

4. **Business Logic Testing**: Tests verify that:
   - Business rules are enforced (e.g., plus-one limits)
   - State transitions work correctly (e.g., event status changes)
   - Statistics calculations are accurate

### Test Design

The test design follows best practices:

1. **Isolation**: Tests are isolated with their own data, and cleanup happens after tests

2. **Mocking Strategy**: The tests use appropriate mocking:
   - Request context is stubbed to simulate tenant context
   - Authentication is simplified using a mock token
   - External services are stubbed when necessary

3. **Assertions**: Tests use specific assertions to verify expected behavior

4. **Organization**: Tests are organized by resource and endpoint

5. **Setup and Teardown**: Proper setup and teardown to ensure test repeatability

### Recommended Test Improvements

1. **Parameterized Tests**: Consider using parameterized tests for similar test cases

2. **Test Data Factories**: Enhance mock data factories for more complex test scenarios

3. **Contract Tests**: Add contract tests against the OpenAPI specification

4. **Integration with CI/CD**: Configure tests to run in CI/CD pipeline

5. **Performance Tests**: Add performance tests for critical endpoints

## Conclusion

The RSVP Service demonstrates a well-designed architecture with clear separation of concerns, strong multi-tenant isolation, and comprehensive error handling. The integration tests we've created provide confidence in the system's correct behavior and resilience to invalid inputs.

Key strengths include the layered architecture, the repository pattern with tenant scoping, and the middleware pipeline for cross-cutting concerns. Areas for improvement include caching, optimization for complex queries, and potentially adopting an event-driven architecture for better scalability.

The integration tests cover all endpoints and verify both happy paths and error cases, with particular attention to multi-tenant isolation. Recommended improvements include parameterized tests, enhanced test data factories, and additional test types such as contract tests and performance tests.

Overall, the RSVP Service is well-architected and thoroughly tested, providing a solid foundation for an event management platform.













Let me explain the common architecture pattern you're using in your application, which is a variation of the Repository Pattern combined with a Service Layer. I'll break down each component and how they work together:

## Repository Pattern

**Purpose**: Repositories abstract the data access logic. They handle all database operations, so your business logic doesn't need to know how data is stored or retrieved.

**Key Responsibilities**:
- CRUD operations (Create, Read, Update, Delete)
- Query building and execution
- Transaction management
- Data mapping between database and domain objects

In your code, repositories like `EventRepository` and `RSVPRepository` encapsulate all Sequelize-specific code.

## Service Layer

**Purpose**: Services contain business logic and orchestrate operations that might involve multiple repositories or external services.

**Key Responsibilities**:
- Implementing business rules and validation
- Coordinating across multiple repositories
- Transaction boundary management
- Domain logic that doesn't belong in models or repositories

## Why Repositories are Passed to Services

Services depend on repositories to access data. There are several reasons for passing repositories to services:

1. **Dependency Injection**: It makes dependencies explicit and testable
2. **Flexibility**: Services can work with different repository implementations
3. **Separation of Concerns**: Services focus on business logic, repositories on data access
4. **Testability**: You can mock repositories when testing services

## Example Flow in Your Application

When an API request comes in:

1. **Controller**: Receives the request, validates basic inputs
   ```javascript
   // In eventController.js
   async createEvent(req, res, next) {
     try {
       const event = await eventService.create(req.body);
       res.status(201).json({ status: 'success', data: event });
     } catch (error) {
       next(error);
     }
   }
   ```

2. **Service**: Applies business logic, uses repositories for data access
   ```javascript
   // In EventService.js
   async create(data) {
     // Validate data
     const validatedData = this.validate(data, this.createSchema);
     
     // Maybe check business rules
     if (needsSomeBusinessCheck) {
       await this.someBusinessCheck(validatedData);
     }
     
     // Use repository to store data
     return this.repository.create(validatedData);
   }
   ```

3. **Repository**: Handles database operations
   ```javascript
   // In EventRepository.js
   async create(data, options = {}) {
     const tenantId = this.getTenantId();
     if (tenantId) {
       data[this.options.tenantField] = tenantId;
     }
     return this.model.create(data, options);
   }
   ```

## The RSVPService Case

The `RSVPService` needs two repositories because its operations often span both RSVP and Guest data:

```javascript
async submitRSVPByInvitationCode(invitationCode, data) {
  // First, use guestRepository to find the guest
  const guest = await this.guestRepository.findByInvitationCode(invitationCode);
  
  // Then, use the main repository (rsvpRepository) to create an RSVP
  const rsvp = await this.submitRSVP(guest.id, data);
  
  return { rsvp, guest: {...} };
}
```

## BaseService's Role

The `BaseService` class:
1. Receives a repository in its constructor
2. Provides generic CRUD methods that delegate to that repository
3. Should provide a `validate` method that services can use for input validation

This allows every service to inherit common functionality while focusing on their specific business logic.

To summarize: this architecture creates clear boundaries between different concerns in your application, making it more maintainable, testable, and scalable.