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

### After Running `make up`

1. **Check if services are running**:
   ```bash
   docker-compose ps
   ```
   You should see your auth-service, PostgreSQL, and Redis containers running.

2. **Access your application**:
   - The authentication service will be available at http://localhost:3000
   - The Swagger documentation will be at http://localhost:3000/api-docs

3. **View logs** to ensure everything started correctly:
   ```bash
   make logs
   # or
   docker-compose logs -f
   ```

4. **Start using your API** - you can now:
   - Test endpoints through Swagger UI
   - Make API requests to your authentication service
   - Develop and modify your code (changes will be reflected due to volume mounting)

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

## Authentication Guide

### Registration and Login Flow

1. **Register a new user**:
   ```
   POST /api/v1/auth/register
   ```
   ```json
   {
     "email": "user@example.com",
     "password": "SecurePassword123",
     "firstName": "John",
     "lastName": "Doe"
   }
   ```

2. **Verify email** (if enabled):
   ```
   POST /api/v1/auth/verify-email
   ```
   ```json
   {
     "token": "verification-token-from-email"
   }
   ```

3. **Login**:
   ```
   POST /api/v1/auth/login
   ```
   ```json
   {
     "email": "user@example.com",
     "password": "SecurePassword123"
   }
   ```
   Response includes `accessToken` and `refreshToken`.

4. **Using the tokens**:
   - Include the access token in the Authorization header: `Authorization: Bearer your-access-token`
   - The refresh token is stored as an HTTP-only cookie or can be sent manually

5. **Refresh token** when access token expires:
   ```
   POST /api/v1/auth/refresh-token
   ```
   ```json
   {
     "refreshToken": "your-refresh-token"
   }
   ```
   (Not needed if using HTTP-only cookies)

6. **Logout**:
   ```
   POST /api/v1/auth/logout
   ```
   (Requires authentication)

### Multi-Factor Authentication

1. **Setup MFA**:
   ```
   POST /api/v1/auth/mfa/setup
   ```
   (Requires authentication)
   
   Response includes QR code to scan with authenticator app.

2. **Confirm MFA setup**:
   ```
   POST /api/v1/auth/mfa/confirm
   ```
   ```json
   {
     "token": "123456"  // Token from authenticator app
   }
   ```
   (Requires authentication)
   
   Response includes backup codes.

3. **Login with MFA**:
   - Regular login will return `requiresMfa: true` when MFA is enabled
   - Complete login with:
   ```
   POST /api/v1/auth/mfa/verify
   ```
   ```json
   {
     "userId": "user-id-from-login-response",
     "token": "123456"  // Token from authenticator app
   }
   ```

4. **Login with backup code**:
   ```
   POST /api/v1/auth/mfa/verify-backup
   ```
   ```json
   {
     "userId": "user-id-from-login-response",
     "backupCode": "backup-code"
   }
   ```

### Password Management

1. **Forgot password**:
   ```
   POST /api/v1/auth/forgot-password
   ```
   ```json
   {
     "email": "user@example.com"
   }
   ```

2. **Reset password**:
   ```
   POST /api/v1/auth/reset-password
   ```
   ```json
   {
     "token": "reset-token-from-email",
     "password": "NewSecurePassword123"
   }
   ```

3. **Change password** (when logged in):
   ```
   POST /api/v1/auth/change-password
   ```
   ```json
   {
     "currentPassword": "CurrentPassword123",
     "newPassword": "NewSecurePassword123"
   }
   ```
   (Requires authentication)

### Session Management

1. **Get active sessions**:
   ```
   GET /api/v1/auth/sessions
   ```
   (Requires authentication)

2. **Terminate a session**:
   ```
   DELETE /api/v1/auth/sessions/:sessionId
   ```
   (Requires authentication)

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

### Testing Kubernetes Locally

To test the Kubernetes setup in development mode, you have several options:

#### Option 1: Minikube

1. **Install and start Minikube**:
   ```bash
   minikube start
   ```

2. **Build and load the Docker image into Minikube**:
   ```bash
   # Point your Docker CLI to Minikube
   eval $(minikube docker-env)
   
   # Build the image
   make docker-build
   
   # Update deployment to use local image
   # Edit kubernetes/auth-service-deployment.yaml to use imagePullPolicy: Never
   ```

3. **Apply Kubernetes manifests**:
   ```bash
   make k8s-apply
   ```

4. **Check if it's working**:
   ```bash
   kubectl get pods
   kubectl get services
   
   # Access the service
   minikube service auth-service --url
   ```

#### Option 2: Kind (Kubernetes IN Docker)

1. **Create a Kind cluster**:
   ```bash
   kind create cluster --name auth-cluster
   ```

2. **Build and load the image**:
   ```bash
   docker build -t auth-service:latest .
   kind load docker-image auth-service:latest --name auth-cluster
   ```

3. **Update deployment to use this image and apply**:
   ```bash
   # Edit kubernetes/auth-service-deployment.yaml to use:
   # image: auth-service:latest
   # imagePullPolicy: Never
   
   make k8s-apply
   ```

4. **Check if it's working**:
   ```bash
   kubectl get pods
   kubectl get services
   ```

#### Option 3: Docker Desktop Kubernetes

If you're using Docker Desktop, you can enable its built-in Kubernetes:

1. **Enable Kubernetes** in Docker Desktop preferences

2. **Build your image**:
   ```bash
   make docker-build
   ```

3. **Apply Kubernetes manifests**:
   ```bash
   make k8s-apply
   ```

4. **Check if it's working**:
   ```bash
   kubectl get pods
   kubectl get services
   ```

Remember that when testing Kubernetes locally, you'll need to set up port-forwarding to access your service:

```bash
kubectl port-forward service/auth-service 3000:80
```

Then you can access it at http://localhost:3000.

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

## Docker, Docker Compose, and Kubernetes Features

### Docker and Docker Compose Setup

1. **Dockerfile**: A production-ready Docker image configuration that:
   - Uses Node.js Alpine for minimal image size
   - Properly handles dependencies installation
   - Configures security best practices

2. **docker-compose.yml**: A complete development environment with:
   - Your authentication service
   - PostgreSQL database with persistent storage
   - Redis for session storage and rate limiting
   - Proper networking between services
   - Environment variable configuration

3. **Database Initialization**:
   - SQL initialization script to create database tables
   - Default roles and permissions setup
   - Indexes for performance optimization

4. **Development Tools**:
   - `.dockerignore` file to keep images small
   - `Makefile` for convenient command shortcuts

### Kubernetes Configuration

For production deployment, Kubernetes manifests include:

1. **Deployment**: 
   - Multiple replicas for high availability
   - Resource limits and requests
   - Rolling update strategy
   - Security context settings
   - Health probes

2. **Service**:
   - Internal ClusterIP for secure communication
   - Proper port configuration

3. **Configuration**:
   - ConfigMap for non-sensitive configuration
   - Secret for sensitive data (passwords, tokens)
   - Environment variable mapping

4. **Autoscaling**:
   - Horizontal Pod Autoscaler (HPA)
   - CPU and memory-based scaling
   - Customized scaling behavior

5. **Health Checks**:
   - Readiness probe for availability
   - Liveness probe for self-healing
   - Detailed health endpoints for monitoring

### Key Benefits

- **Development/Production Parity**: Same environment everywhere
- **Scalability**: Easily scale with increasing load
- **High Availability**: Multiple replicas and self-healing
- **Security**: Proper secrets management
- **Resource Efficiency**: Appropriate resource allocation
- **Easy Operations**: Common commands in the Makefile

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










// Example usage in a route
router.get('/resources',
  verifyAuth(),
  verifyPermission('resources:read'),
  resourceController.listResources
);

// Example with multiple permissions (any one is sufficient)
router.delete('/resources/:id',
  verifyAuth(),
  verifyPermission(['resources:delete', 'resources:admin']),
  resourceController.deleteResource
);

// Example requiring all permissions
router.post('/sensitive-action',
  verifyAuth(),
  verifyPermission(['users:write', 'admin:actions'], { requireAll: true }),
  adminController.performSensitiveAction
);







In your frontend, you **should automate CSRF token handling**, but the implementation differs slightly from Swagger UI. Here's how to do it properly:

---

### **Frontend Implementation (Automatic CSRF Handling)**
#### 1. **Fetch CSRF Token on Initial Load**
```javascript
// src/utils/auth.js (or similar)
let csrfToken = null;

export const fetchCsrfToken = async () => {
  const response = await fetch('/api/v1/csrf-token', {
    credentials: 'include', // Required for cookies
  });
  const data = await response.json();
  csrfToken = data.csrfToken; // Store token in memory
  return csrfToken;
};

// Fetch token when app loads (e.g., in React's useEffect)
fetchCsrfToken();
```

#### 2. **Axios Interceptor (Recommended)**
If using Axios:
```javascript
// src/api/client.js
import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  withCredentials: true, // Send cookies
});

// Automatically add CSRF token to mutating requests
api.interceptors.request.use((config) => {
  if (['post', 'put', 'patch', 'delete'].includes(config.method?.toLowerCase())) {
    config.headers['X-CSRF-Token'] = csrfToken; // From fetchCsrfToken()
  }
  return config;
});

export default api;
```

#### 3. **Handle Token Refresh on 403 Errors**
```javascript
// Add response interceptor to handle expired tokens
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 403 && error.config?.url !== '/csrf-token') {
      // Token expired? Refresh it and retry
      await fetchCsrfToken();
      const newConfig = { ...error.config };
      newConfig.headers['X-CSRF-Token'] = csrfToken;
      return api.request(newConfig);
    }
    return Promise.reject(error);
  }
);
```

---

### **Alternative: Fetch API Wrapper**
If not using Axios:
```javascript
// src/api/fetchWrapper.js
let csrfToken = null;

export const secureFetch = async (url, options = {}) => {
  const isMutating = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(options.method?.toUpperCase());

  // Add CSRF token for mutating requests
  if (isMutating) {
    if (!csrfToken) await fetchCsrfToken();
    options.headers = {
      ...options.headers,
      'X-CSRF-Token': csrfToken,
    };
  }

  const response = await fetch(`/api/v1${url}`, {
    ...options,
    credentials: 'include', // Always send cookies
  });

  if (response.status === 403) {
    // Token expired? Refresh and retry once
    csrfToken = await fetchCsrfToken();
    return secureFetch(url, options);
  }

  return response;
};
```

---

### **Key Differences from Swagger UI**
| Feature               | Swagger UI Implementation | Frontend Implementation |
|-----------------------|--------------------------|-------------------------|
| **Token Fetch**       | Automatic per-request    | Fetch once on app load  |
| **Cookie Handling**   | `credentials: 'include'` | `withCredentials: true` |
| **Error Recovery**    | None (fails visibly)     | Auto-retry on 403       |
| **Storage**           | Temporary in-memory      | In-memory or context    |

---

### **Best Practices for Frontend**
1. **Store Token in Memory**  
   - Avoid `localStorage` (XSS risk). Use React context/state or a global variable.

2. **Retry Logic**  
   - Automatically refresh the token if a 403 occurs (like the interceptor example).

3. **Framework-Specific Examples**
   - **React**: Fetch token in `useEffect` and store in context.
   - **Vue**: Use a Pinia/Vuex store for the token.
   - **Svelte**: Store in a writable store.

4. **SSR Considerations**  
   For Next.js/Nuxt:
   ```javascript
   // Next.js example (getServerSideProps)
   export async function getServerSideProps({ req }) {
     const response = await fetch('http://backend/api/csrf-token', {
       headers: { cookie: req.headers.cookie || '' },
     });
     const { csrfToken } = await response.json();
     return { props: { csrfToken } };
   }
   ```

---

### **Why Automate in Frontend?**
- **Security**: Ensures no mutating request is ever sent without a token.
- **DX**: Developers don’t need to manually handle tokens.
- **Consistency**: Matches Swagger UI behavior but with better error recovery.

This approach mirrors how frameworks like Laravel, Rails, and Django handle CSRF in their frontend integrations.