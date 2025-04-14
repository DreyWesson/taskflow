## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL
- Docker and Docker Compose (optional)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd rsvp-service
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root directory with the following variables:
   ```
   NODE_ENV=development
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=rsvp_dev
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   ```

4. Run database migrations:
   ```
   npx sequelize-cli db:migrate
   ```

5. Start the server:
   ```
   npm start
   ```

### Using Docker

1. Build and start the containers:
   ```
   docker-compose up -d
   ```

2. The service will be available at `http://localhost:3000`

### Development with Mock Data

For development and testing purposes, you can use the mock data server:

```
npm run dev:mock
```

This will:
1. Start the server with mock data
2. Create sample organization, event, guest, and RSVP records
3. Enable Swagger UI at `http://localhost:3000/api-docs`

To authenticate with the API in development mode:
- Use the bearer token: `mock-token`
- You can provide this in Swagger UI's Authorize dialog or as a request header

## API Documentation

The API documentation is available via Swagger UI when running in development mode. Visit `/api-docs` to explore and test the API endpoints.
















Summary of Implementation
You now have a comprehensive implementation of the multi-tenancy features for your RSVP microservice. Here's a summary of what has been implemented:
1. Request Context
We've implemented a robust request context using AsyncLocalStorage to store tenant information throughout the request lifecycle. This allows you to:

Store and retrieve organization, event, and user data
Access tenant context from anywhere in the codebase
Maintain isolation between different tenants

2. Tenant Resolution Middleware
We've created middleware functions that:

Extract tenant information from URL parameters (organizationSlug, eventSlug)
Verify tenant existence and active status
Store tenant data in the request context
Support both organization-level and event-level tenancy

3. Repository Pattern
We've implemented a powerful repository pattern with:

A base repository class with tenant-aware CRUD operations
Automatic tenant filtering on all database queries
Support for transaction management
Model-specific repositories for Organization, Event, Guest, and RSVP entities

4. Services Layer
We've created service classes that:

Use repositories for data access
Implement business logic with proper validation
Handle complex operations like relationship management
Provide statistics and reporting capabilities

5. API Routes
We've implemented comprehensive API routes for:

Public event access and RSVP submission
Organizations management
Events management
Guests management with plus-one support
RSVPs management with schedule item attendance

6. Supporting Components
We've also implemented:

Error handling middleware with structured responses
Logging with Winston
Database configuration
Docker and Docker Compose setup
Unit tests for key components

Next Steps
Now that you have a solid foundation for multi-tenancy, you can:

Implement the remaining controllers and routes
Add authentication and authorization mechanisms
Implement additional features like QR code generation, email notifications, etc.
Create more comprehensive tests including integration tests
Set up CI/CD pipelines for automated testing and deployment

The implemented code follows a clean architecture pattern with proper separation of concerns, making it easy to maintain and extend as your requirements evolve.