// // src/app.js
// const express = require('express');
// const cors = require('cors');
// const compression = require('compression');
// const cookieParser = require('cookie-parser');
// const RedisStore = require('connect-redis');
// const session = require('express-session');
// // const RedisStore = require('connect-redis')(session);
// const morgan = require('morgan');
// const config = require('./config');
// const redisClient = require('./db/redis');
// const db = require('./db/postgres');

// // Import security middleware
// const { applySecurityHeaders } = require('./middlewares/security/securityHeadersMiddleware');
// const { sanitizeUserInput } = require('./middlewares/security/inputSanitizationMiddleware');
// const { blockMaliciousIps, apiRateLimiter } = require('./middlewares/security/rateLimitMiddleware');

// // Import routes
// const authRoutes = require('./routes/authRoutes');
// const roleRoutes = require('./routes/roleRoutes');
// const userRoutes = require('./routes/userRoutes');
// // Add other route imports as needed

// // Import error handler
// const { errorHandler } = require('./utils/apiError');

// // Create Express app
// const app = express();

// // Trust proxies if in production
// if (config.NODE_ENV === 'production') {
//   app.set('trust proxy', config.TRUSTED_PROXIES);
// }

// // Apply base middleware
// app.use(express.json({ limit: '10kb' }));
// app.use(express.urlencoded({ extended: true, limit: '10kb' }));
// app.use(cookieParser(config.COOKIE_SECRET));
// app.use(compression());

// // Apply security headers
// app.use(applySecurityHeaders);

// // Apply CORS settings
// app.use(cors({
//   origin: config.CORS_ORIGIN,
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token']
// }));

// // Apply logging
// if (config.NODE_ENV === 'development') {
//   app.use(morgan('dev'));
// } else {
//   app.use(morgan('combined'));
// }

// // Block malicious IPs
// app.use(blockMaliciousIps);

// // Apply global rate limiting
// app.use(apiRateLimiter);

// // Session configuration for CSRF protection
// const sessionConfig = {
//   secret: config.COOKIE_SECRET,
//   name: 'session',
//   resave: false,
//   saveUninitialized: false,
//   cookie: {
//     secure: config.COOKIE_SECURE,
//     httpOnly: true,
//     sameSite: config.COOKIE_SAME_SITE,
//     domain: config.COOKIE_DOMAIN || undefined,
//     maxAge: 24 * 60 * 60 * 1000 // 24 hours
//   }
// };

// // Use Redis for session store if available
// if (redisClient.isReady) {
//   sessionConfig.store = new RedisStore({ 
//     client: redisClient,
//     prefix: 'sess:',
//     ttl: 86400 // 1 day in seconds
//   });
//   console.log('Using Redis for session storage');
// } else {
//   console.log('Redis unavailable for session storage, using in-memory store');
//   // Memory store is used automatically when no store is specified
// }

// // app.use(session(sessionConfig));
// app.use(session({
//   store: new RedisStore({ client: redisClient }),
//   // other session options...
// }));

// // Attach Redis client to request object for token blacklisting
// app.use((req, res, next) => {
//   req.redisClient = redisClient;
//   next();
// });

// // Apply input sanitization to all routes
// app.use(sanitizeUserInput);

// // API routes with version prefix
// app.use('/api/v1/auth', authRoutes);
// app.use('/api/v1/roles', roleRoutes);
// app.use('/api/v1/users', userRoutes);
// // Add other route middleware as needed

// // Health check endpoint
// app.get('/health', async (req, res) => {
//   // Check Redis connection if enabled
//   let redisStatus = 'disabled';
//   if (config.REDIS_ENABLED) {
//     redisStatus = redisClient.isReady ? 'connected' : 'disconnected';
//   }
  
//   // Check database connection
//   const dbStatus = db.isConnected() ? 'connected' : 'disconnected';
  
//   const healthStatus = {
//     status: dbStatus === 'connected' && (redisStatus === 'connected' || redisStatus === 'disabled') ? 'UP' : 'DOWN',
//     timestamp: new Date().toISOString(),
//     environment: config.NODE_ENV,
//     uptime: process.uptime(),
//     services: {
//       database: dbStatus,
//       redis: redisStatus
//     },
//     version: process.env.npm_package_version || '1.0.0'
//   };
  
//   // Return appropriate status code based on health status
//   const statusCode = healthStatus.status === 'UP' ? 200 : 503;
//   res.status(statusCode).json(healthStatus);
// });

// // Readiness endpoint - useful for container orchestration
// app.get('/ready', (req, res) => {
//   const isReady = db.isConnected() && 
//                  (!config.REDIS_ENABLED || redisClient.isReady);
  
//   if (isReady) {
//     return res.status(200).json({ status: 'READY' });
//   }
//   return res.status(503).json({ status: 'NOT_READY' });
// });

// // 404 handler for undefined routes
// app.use('*', (req, res) => {
//   res.status(404).json({
//     success: false,
//     error: {
//       statusCode: 404,
//       message: `Cannot ${req.method} ${req.originalUrl}`,
//       errorCode: 'ROUTE_NOT_FOUND'
//     }
//   });
// });

// // Global error handler
// app.use(errorHandler);

// // Add isConnected method to DB module if not already present
// if (!db.isConnected) {
//   db.isConnected = () => {
//     return db.pool && db.pool.totalCount > 0;
//   };
// }

// module.exports = app;
// src/app.js
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const RedisStore = require('connect-redis');
const morgan = require('morgan');
const config = require('./config');
const redisClient = require('./db/redis');
const db = require('./db/postgres');

// Import security middleware
const { applySecurityHeaders } = require('./middlewares/security/securityHeadersMiddleware');
const { sanitizeUserInput } = require('./middlewares/security/inputSanitizationMiddleware');
const { blockMaliciousIps, apiRateLimiter } = require('./middlewares/security/rateLimitMiddleware.js');

// Import routes
const authRoutes = require('./routes/authRoutes');
const roleRoutes = require('./routes/roleRoutes');
const userRoutes = require('./routes/userRoutes.js');
// Add other route imports as needed

// Import error handler
const { errorHandler } = require('./utils/apiError');

// Create Express app
const app = express();

// Trust proxies if in production
if (config.NODE_ENV === 'production') {
  app.set('trust proxy', config.TRUSTED_PROXIES);
}

// Apply base middleware
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser(config.COOKIE_SECRET));
app.use(compression());

// Apply security headers
app.use(applySecurityHeaders);

// Apply CORS settings
app.use(cors({
  origin: config.CORS_ORIGIN,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token']
}));

// Apply logging
if (config.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Block malicious IPs
app.use(blockMaliciousIps);

// Apply global rate limiting
app.use(apiRateLimiter);

// Session configuration for CSRF protection
const sessionConfig = {
  secret: config.COOKIE_SECRET,
  name: 'session',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: config.COOKIE_SECURE,
    httpOnly: true,
    sameSite: config.COOKIE_SAME_SITE,
    domain: config.COOKIE_DOMAIN || undefined,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
};

// Use Redis for session store if available
if (redisClient.isReady) {
  // Create Redis store with the RedisStore constructor
  sessionConfig.store = new RedisStore({ 
    client: redisClient,
    prefix: 'sess:',
    ttl: 86400 // 1 day in seconds
  });
  console.log('Using Redis for session storage');
} else {
  console.log('Redis unavailable for session storage, using in-memory store');
  // Memory store is used automatically when no store is specified
}

// Apply session middleware with the complete config
app.use(session(sessionConfig));

// Attach Redis client to request object for token blacklisting
app.use((req, res, next) => {
  req.redisClient = redisClient;
  next();
});

// Apply input sanitization to all routes
app.use(sanitizeUserInput);

// API routes with version prefix
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/roles', roleRoutes);
app.use('/api/v1/users', userRoutes);
// Add other route middleware as needed

// Health check endpoint
app.get('/health', async (req, res) => {
  // Check Redis connection if enabled
  let redisStatus = 'disabled';
  if (config.REDIS_ENABLED) {
    redisStatus = redisClient.isReady ? 'connected' : 'disconnected';
  }
  
  // Check database connection
  const dbStatus = db.isConnected() ? 'connected' : 'disconnected';
  
  const healthStatus = {
    status: dbStatus === 'connected' && (redisStatus === 'connected' || redisStatus === 'disabled') ? 'UP' : 'DOWN',
    timestamp: new Date().toISOString(),
    environment: config.NODE_ENV,
    uptime: process.uptime(),
    services: {
      database: dbStatus,
      redis: redisStatus
    },
    version: process.env.npm_package_version || '1.0.0'
  };
  
  // Return appropriate status code based on health status
  const statusCode = healthStatus.status === 'UP' ? 200 : 503;
  res.status(statusCode).json(healthStatus);
});

// Readiness endpoint - useful for container orchestration
app.get('/ready', (req, res) => {
  const isReady = db.isConnected() && 
                 (!config.REDIS_ENABLED || redisClient.isReady);
  
  if (isReady) {
    return res.status(200).json({ status: 'READY' });
  }
  return res.status(503).json({ status: 'NOT_READY' });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      statusCode: 404,
      message: `Cannot ${req.method} ${req.originalUrl}`,
      errorCode: 'ROUTE_NOT_FOUND'
    }
  });
});

// Global error handler
app.use(errorHandler);

// Add isConnected method to DB module if not already present
if (!db.isConnected) {
  db.isConnected = () => {
    return db.pool && db.pool.totalCount > 0;
  };
}

module.exports = app;