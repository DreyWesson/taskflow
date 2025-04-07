# QR Code Service

A microservice for generating, managing, and validating QR codes for the Oporify event management platform.

## Features

- Generate QR codes for various purposes (event access, RSVP, check-in, attendance tracking)
- Batch generation of QR codes for guest lists
- QR code validation with secure signatures
- Check-in processing with QR codes
- Event statistics based on QR code usage
- Redis-based caching for high performance
- JWT-based authentication and role-based authorization
- Swagger API documentation

## Architecture

This service is part of the Oporify microservices architecture:

- **QR Code Service**: Generates and validates QR codes
- **Event Service**: Manages event details and settings
- **User Service**: Handles user authentication and permissions
- **RSVP Service**: Processes guest responses
- **Other services**: Payment, Media, etc.

## API Documentation

The API is documented using Swagger UI, available at `/api-docs` when the service is running.

Key endpoints:

- `POST /api/v1/qr/generate` - Generate a QR code
- `POST /api/v1/qr/validate` - Validate a QR code
- `POST /api/v1/qr/batch` - Generate QR codes in batch
- `GET /api/v1/qr/:qrId` - Get a specific QR code by ID
- `POST /api/v1/qr/check-in` - Process check-in with a QR code
- `GET /api/v1/qr/event/:eventId/stats` - Get QR code statistics for an event

## Requirements

- Node.js 18+
- Redis
- Docker and Docker Compose (for containerized deployment)

## Installation

### Local Development

1. Clone the repository:

```bash
git clone https://github.com/oporify/qr-code-service.git
cd qr-code-service
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
# Edit .env with your specific configuration
```

4. Start Redis (using Docker for local development):

```bash
docker run --name redis -p 6379:6379 -d redis:alpine
```

5. Start the service:

```bash
npm run dev
```

The service will be available at http://localhost:5000 with Swagger docs at http://localhost:5000/api-docs.

### Docker Deployment

1. Clone the repository:

```bash
git clone https://github.com/oporify/qr-code-service.git
cd qr-code-service
```

2. Create a `.env` file for Docker:

```bash
cp .env.example .env
# Edit .env with your production configuration
```

3. Build and start the containers:

```bash
docker-compose up -d
```

4. Check service status:

```bash
docker-compose ps
```

## Configuration

Key environment variables:

- `NODE_ENV` - Environment (development/production)
- `PORT` - Port number (default: 5000)
- `JWT_SECRET` - Secret key for JWT validation
- `QR_SECRET_KEY` - Secret key for QR code signatures
- `REDIS_URL` - Redis connection URL
- `QR_CODE_EXPIRY` - Default expiry time for QR codes (in seconds)
- `API_GATEWAY_URL` - URL for the API gateway
- `EVENT_SERVICE_URL` - URL for the Event Service
- `USER_SERVICE_URL` - URL for the User Service

## Security

This service implements multiple security measures:

1. **JWT Authentication**: Validates user tokens for all API calls
2. **Role-Based Access Control**: Restricts endpoints based on user roles
3. **Signed QR Codes**: Uses HMAC signatures to prevent tampering
4. **Rate Limiting**: Prevents abuse of the API
5. **QR Code Expiration**: All QR codes have an expiry timestamp
6. **Redis Cache**: Improves performance and enables invalidation

## Integrations

The QR Code Service integrates with other microservices:

1. **Authentication Service**: For JWT validation
2. **Event Service**: For event details and persistent storage
3. **User Service**: For user roles and permissions

## Deployment

### Kubernetes Deployment

For production deployment, we recommend using Kubernetes:

1. Build and push the Docker image:

```bash
docker build -t oporify/qr-service:latest .
docker push oporify/qr-service:latest
```

2. Apply the Kubernetes manifest:

```bash
kubectl apply -f k8s/qr-service.yaml
```

3. Verify deployment:

```bash
kubectl get pods -n oporify
```

### Scaling

The service is designed to scale horizontally. You can adjust the number of replicas:

```bash
kubectl scale deployment qr-service --replicas=3 -n oporify
```

For Redis, consider using a managed Redis service or Redis Cluster for production.

## Monitoring

The service includes:

- Health check endpoint at `/health`
- Detailed logging with Winston
- Request logging with Morgan

For production monitoring, consider integrating with:
- Prometheus for metrics
- ELK stack for log aggregation
- New Relic or Datadog for application performance monitoring

## Development Workflow

1. Create a feature branch
2. Implement changes
3. Run tests: `npm test`
4. Run linting: `npm run lint`
5. Submit a pull request

## QR Code Types and Usage

The service supports several QR code types:

1. **Event QR Code**: General-purpose QR for event access
2. **RSVP QR Code**: For streamlined guest RSVP process
3. **Check-in QR Code**: For event staff to validate guests
4. **Attendance QR Code**: For tracking guest attendance

## Best Practices

When using this service:

1. Always validate QR codes before processing
2. Use batch generation for large guest lists
3. Set appropriate expiry times for QR codes
4. Implement proper error handling for failed QR scans
5. Use the statistics API to track usage patterns

## License

[MIT License](LICENSE)

## Contact

For questions or support, contact the development team at dev@oporify.com.

# QR Code Service Integration Guide

This guide provides instructions for integrating the QR Code Service with other microservices in the Oporify platform.

## Service Overview

The QR Code Service handles:
1. QR code generation for events, RSVPs, and check-ins
2. QR code validation and verification
3. Guest check-in processing
4. QR code statistics

## Integration Points

### 1. Authentication Service Integration

The QR Code Service relies on JWT tokens provided by the Authentication Service.

#### How to Implement:

1. Ensure the `JWT_SECRET` matches between services
2. Include a valid JWT in the `Authorization` header for all requests:
   ```
   Authorization: Bearer your_jwt_token
   ```
3. User roles are validated for certain endpoints

### 2. Event Service Integration

The QR Code Service sends check-in data to the Event Service for persistent storage.

#### How to Implement:

1. Set the correct `EVENT_SERVICE_URL` in the configuration
2. The Event Service should expose an endpoint: `POST /api/v1/events/:eventId/check-in`
3. The endpoint should accept the check-in data format:
   ```json
   {
     "checkInId": "uuid",
     "eventId": "event-id",
     "guestId": "guest-id",
     "guestName": "Guest Name",
     "timestamp": "2023-10-20T15:30:45Z",
     "notes": "Optional notes",
     "qrId": "qr-code-id",
     "staffId": "staff-user-id"
   }
   ```

### 3. User Service Integration

The QR Code Service validates user roles with the User Service for event-specific permissions.

#### How to Implement:

1. Set the correct `USER_SERVICE_URL` in the configuration
2. The User Service should expose an endpoint: `GET /api/v1/users/:userId/events/:eventId/roles`
3. The endpoint should return the user's roles for the specific event:
   ```json
   {
     "userId": "user-id",
     "eventId": "event-id",
     "roles": ["event-owner", "event-staff"]
   }
   ```

## Frontend Integration

### 1. Generating QR Codes

To generate a QR code for an event:

```javascript
const generateQRCode = async (eventId, coupleName) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      eventId,
      qrType: 'event',
      coupleName,
      baseUrl: 'https://oporify.com'
    })
  });

  const data = await response.json();
  return data.qrCodeData; // Base64 encoded QR code image
};
```

### 2. Validating QR Codes at Event Check-in

```javascript
const validateQRCode = async (qrPayload, eventId) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/check-in', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${staffToken}`
    },
    body: JSON.stringify({
      qrPayload,
      eventId,
      checkInNotes: 'Checked in at main entrance'
    })
  });

  return await response.json();
};
```

### 3. Batch Generating QR Codes for Guest List

```javascript
const generateBatchQRCodes = async (eventId, coupleName, guests) => {
  const response = await fetch('https://api.oporify.com/qr-service/api/v1/qr/batch', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    },
    body: JSON.stringify({
      eventId,
      qrType: 'rsvp',
      coupleName,
      baseUrl: 'https://oporify.com',
      guests, // Array of guest objects with guestId
      expiryHours: 720 // 30 days expiry
    })
  });

  return await response.json();
};
```

## Handling QR Code Scanning in Mobile App

For mobile apps, implement QR code scanning with these steps:

1. Use a QR code scanning library (e.g., react-native-camera, expo-barcode-scanner)
2. When a QR code is detected, extract the payload
3. Send the payload to the validation endpoint
4. Process the response accordingly

Example in React Native:

```javascript
import { BarCodeScanner } from 'expo-barcode-scanner';

const ScanQRScreen = () => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ type, data }) => {
    setScanned(true);
    try {
      const result = await validateQRCode(data, currentEventId);
      if (result.success) {
        // Show success message
        Alert.alert('Success', `Checked in ${result.guestName}`);
      } else {
        // Show error message
        Alert.alert('Error', result.reason || 'Invalid QR code');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to validate QR code');
    }
  };

  if (hasPermission === null) {
    return <Text>Requesting camera permission...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={{ width: '100%', height: '100%' }}
      />
      {scanned && (
        <Button title="Scan Again" onPress={() => setScanned(false)} />
      )}
    </View>
  );
};
```

## Best Practices for Integration

1. **Error Handling**: Always handle API errors gracefully
2. **Caching**: Cache QR codes on the client side when appropriate
3. **Offline Support**: Implement offline scanning capability with sync when back online
4. **Rate Limiting**: Respect the API rate limits
5. **Security**: Never expose QR secret keys in client-side code
6. **Validation**: Always validate QR codes before taking actions
7. **Timeout Handling**: Implement proper timeout handling for API requests

## Common Integration Issues

1. **JWT Token Expiration**: Ensure your authentication logic refreshes tokens
2. **Cross-Origin Issues**: Configure CORS properly in development
3. **QR Code Size**: Consider optimal QR code size for different devices
4. **Camera Permissions**: Handle camera permission flows properly
5. **QR Code Expiry**: Inform users when QR codes are expired

## Need Help?

If you encounter issues integrating the QR Code Service, contact:

- Documentation: https://docs.oporify.com/qr-service
- Support: api-support@oporify.com
- API Status Page: https://status.oporify.com





docker rm $(docker ps -aq)
docker volume rm $(docker volume ls -q)
docker network rm $(docker network ls -q)


QR Service Database Tools Guide
Here's how you can interact with Redis and PostgreSQL to inspect what's being stored by your QR service:
Redis CLI
To access Redis and explore its contents:

```
# Connect to the Redis container
docker exec -it qr-service-redis redis-cli

# List all keys (be careful with large databases)
KEYS *

# View event-specific QR codes
SMEMBERS event:<event-id>:qrcodes

# Check QR code data
GET qr:<qr-id>

# Get event configuration
GET event:<event-id>:config

# View statistics for an event
HGETALL event:<event-id>:stats

# See recent check-ins (time series data)
XRANGE event:<event-id>:checkins - + COUNT 10

# List fallback codes for an event
SMEMBERS event:<event-id>:fallback_codes
```

PostgreSQL CLI
To access PostgreSQL and query the database:

```
# Connect to the PostgreSQL container
docker exec -it qr-service-postgres psql -U postgres qrcode_db

# List all tables
\dt

# View QR codes
SELECT * FROM "QRCodes" LIMIT 10;

# Check all events
SELECT * FROM "Events";

# View guests for a specific event
SELECT * FROM "Guests" WHERE "eventId" = '<event-id>';

# Check check-ins
SELECT * FROM "CheckIns" LIMIT 20;

# Complex query: Get check-ins by hour
SELECT 
  date_trunc('hour', timestamp) AS hour, 
  COUNT(*) AS count 
FROM "CheckIns" 
GROUP BY hour 
ORDER BY hour;

# Exit PostgreSQL cli
\q
```


Docker Compose Commands
To manage and monitor your containers:
# View logs for specific services
docker-compose logs -f qr-service-redis
docker-compose logs -f qr-service-postgres

# Restart services when needed
docker-compose restart qr-service-redis
docker-compose restart qr-service-postgres

# Backup PostgreSQL database
docker exec -t qr-service-postgres pg_dump -U postgres qrcode_db > qrcode_backup.sql

# Backup Redis data
docker exec -t qr-service-redis redis-cli SAVE
docker cp qr-service-redis:/data/dump.rdb redis_backup.rdb

This guide should help you explore and verify the data being stored by your QR code service. Always be careful when accessing production databases, and consider implementing read-only roles for exploration.