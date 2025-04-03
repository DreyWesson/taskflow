// /**
//  * Express application setup
//  * Configures middleware, security, sessions, and routes
//  */

// const express = require('express');
// const session = require('express-session');
// const RedisStore = require('connect-redis').default;
// const morgan = require('morgan');
// const helmet = require('helmet');
// const cors = require('cors');
// const cookieParser = require('cookie-parser');
// const compression = require('compression');
// const path = require('path');

// // Import configuration and services
// const config = require('./config');
// const redis = require('./db/redis');
// const postgres = require('./db/postgres');
// const roleService = require('./services/role');
// const logger = require('./utils/logger'); // Assuming a centralized logger

// // Import API routes
// const apiRoutes = require('./routes');

// // Import middleware
// const { errorHandler } = require('./utils/apiError');
// const securityHeadersMiddleware = require('./middlewares/security/securityHeadersMiddleware');
// const csrfMiddleware = require('./middlewares/security/csrfMiddleware');
// const rateLimitMiddleware = require('./middlewares/security/rateLimitMiddleware');
// const inputSanitizationMiddleware = require('./middlewares/security/inputSanitizationMiddleware');
// const authMiddleware = require('./middlewares/auth/authMiddleware');

// // Create Express application
// const app = express();

// // Request logging
// app.use(morgan(config.server.isProduction ? 'combined' : 'dev', {
//   stream: {
//     write: message => logger.info(message.trim())
//   }
// }));

// // Security headers
// app.use(helmet());
// app.use(securityHeadersMiddleware());

// // Body parsers and compression
// app.use(compression());
// app.use(express.json({ limit: '1mb' }));
// app.use(express.urlencoded({ extended: true, limit: '1mb' }));
// app.use(cookieParser(config.cookies.secret));

// // Input sanitization for all requests
// app.use(inputSanitizationMiddleware.sanitizeBody());
// app.use(inputSanitizationMiddleware.sanitizeQuery());
// app.use(inputSanitizationMiddleware.sanitizeParams());

// // CORS configuration
// app.use(cors({
//   origin: config.server.corsOrigins,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
//   credentials: true,
//   maxAge: 86400 // 24 hours in seconds
// }));

// // Set up Redis session store
// app.use(async (req, res, next) => {
//   try {
//     const redisClient = await redis.initialize();
    
//     // Configure sessions with Redis store
//     const sessionMiddleware = session({
//       store: new RedisStore({ 
//         client: redisClient,
//         prefix: 'session:',
//         ttl: config.redis.ttl.session
//       }),
//       secret: config.cookies.secret,
//       name: 'sid', // Custom session ID cookie name
//       resave: false,
//       saveUninitialized: false,
//       cookie: {
//         maxAge: config.cookies.maxAge,
//         secure: config.cookies.secure,
//         httpOnly: config.cookies.httpOnly,
//         sameSite: config.cookies.sameSite,
//         domain: config.cookies.domain || undefined
//       }
//     });
    
//     // Apply session middleware
//     sessionMiddleware(req, res, next);
//   } catch (error) {
//     logger.error('Failed to initialize Redis session:', error);
    
//     // Fall back to memory store in development
//     if (config.server.isDevelopment) {
//       session({
//         secret: config.cookies.secret,
//         name: 'sid',
//         resave: false,
//         saveUninitialized: false,
//         cookie: {
//           maxAge: config.cookies.maxAge,
//           secure: false
//         }
//       })(req, res, next);
//     } else {
//       next(error);
//     }
//   }
// });

// // Rate limiting for API endpoints
// if (config.security.rateLimit.enabled) {
//   app.use(rateLimitMiddleware.api());
// }

// // CSRF protection for mutating requests
// if (config.security.csrf.enabled) {
//   app.use(csrfMiddleware.csrfProtectionForMutatingRequests());
// }

// // Token refresher middleware - automatically refreshes expired access tokens
// app.use(authMiddleware.tokenRefresher());

// // Mount API routes
// app.use(config.server.apiBaseUrl, apiRoutes);

// // 404 handler for undefined routes
// app.use((req, res, next) => {
//   const error = new Error(`Not Found - ${req.originalUrl}`);
//   error.status = 404;
//   next(error);
// });

// // Global error handler
// app.use(errorHandler(true)); // Enable error logging

// // Application initialization function
// const initializeApp = async () => {
//   try {
//     // Initialize database connections
//     await postgres.initialize();
//     logger.info('PostgreSQL database connected successfully');
    
//     await redis.initialize();
//     logger.info('Redis connected successfully');
    
//     // Initialize role service (sets up default roles)
//     await roleService.initialize();
//     logger.info('Role service initialized successfully');
    
//     logger.info('Application initialized successfully');
//     return true;
//   } catch (error) {
//     logger.error('Failed to initialize application:', error);
//     return false;
//   }
// };

// // Expose initialization function
// app.initialize = initializeApp;

// module.exports = app;
/**
 * Express application setup
 * Configures middleware, security, sessions, and routes
 */

const express = require('express');
const session = require('express-session');
const RedisStore = require('connect-redis').default;
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const path = require('path');
const swaggerUi = require('swagger-ui-express');

// Import configuration and services
const config = require('./config');
const redis = require('./db/redis');
const postgres = require('./db/postgres');
const roleService = require('./services/role');
const logger = require('./utils/logger'); // Assuming a centralized logger

// Import API routes
const apiRoutes = require('./routes');

// Import middleware
const { errorHandler } = require('./utils/apiError');
const securityHeadersMiddleware = require('./middlewares/security/securityHeadersMiddleware');
const csrfMiddleware = require('./middlewares/security/csrfMiddleware');
const rateLimitMiddleware = require('./middlewares/security/rateLimitMiddleware');
const inputSanitizationMiddleware = require('./middlewares/security/inputSanitizationMiddleware');
const authMiddleware = require('./middlewares/auth/authMiddleware');

// Import Swagger configuration
const { swaggerSpec, validateSwaggerSpec } = require('./config/swagger');

// Create Express application
const app = express();

// Validate Swagger documentation at startup
if (!validateSwaggerSpec()) {
  logger.warn('Swagger specification has validation issues!');
}

// Request logging
app.use(morgan(config.server.isProduction ? 'combined' : 'dev', {
  stream: {
    write: message => logger.info(message.trim())
  }
}));

// Security headers
app.use(helmet());
app.use(securityHeadersMiddleware());

// Body parsers and compression
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser(config.cookies.secret));

// Input sanitization for all requests
app.use(inputSanitizationMiddleware.sanitizeBody());
app.use(inputSanitizationMiddleware.sanitizeQuery());
app.use(inputSanitizationMiddleware.sanitizeParams());

// CORS configuration
app.use(cors({
  origin: config.server.corsOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 86400 // 24 hours in seconds
}));

// Set up Redis session store
app.use(async (req, res, next) => {
  try {
    const redisClient = await redis.initialize();
    
    // Configure sessions with Redis store
    const sessionMiddleware = session({
      store: new RedisStore({ 
        client: redisClient,
        prefix: 'session:',
        ttl: config.redis.ttl.session
      }),
      secret: config.cookies.secret,
      name: 'sid', // Custom session ID cookie name
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: config.cookies.maxAge,
        secure: config.cookies.secure,
        httpOnly: config.cookies.httpOnly,
        sameSite: config.cookies.sameSite,
        domain: config.cookies.domain || undefined
      }
    });
    
    // Apply session middleware
    sessionMiddleware(req, res, next);
  } catch (error) {
    logger.error('Failed to initialize Redis session:', error);
    
    // Fall back to memory store in development
    if (config.server.isDevelopment) {
      session({
        secret: config.cookies.secret,
        name: 'sid',
        resave: false,
        saveUninitialized: false,
        cookie: {
          maxAge: config.cookies.maxAge,
          secure: false
        }
      })(req, res, next);
    } else {
      next(error);
    }
  }
});

// Rate limiting for API endpoints
if (config.security.rateLimit.enabled) {
  app.use(rateLimitMiddleware.api());
}

// CSRF protection for mutating requests
if (config.security.csrf.enabled) {
  app.use(csrfMiddleware.csrfProtectionForMutatingRequests());
}

// Token refresher middleware - automatically refreshes expired access tokens
app.use(authMiddleware.tokenRefresher());

// Setup Swagger UI
// Only serve Swagger in non-production environments or if explicitly enabled
if (!config.server.isProduction || config.swagger?.enableInProduction) {
  // Set up Swagger UI options
  const swaggerUiOptions = {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Authentication Service API Documentation',
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
    }
  };
  
  // Serve Swagger UI
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
  
  // Serve Swagger JSON
  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });
  
  logger.info('Swagger UI available at /api-docs');
}

// Mount API routes
app.use(config.server.apiBaseUrl, apiRoutes);

// 404 handler for undefined routes
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  next(error);
});

// Global error handler
app.use(errorHandler(true)); // Enable error logging

// Application initialization function
const initializeApp = async () => {
  try {
    // Initialize database connections
    await postgres.initialize();
    logger.info('PostgreSQL database connected successfully');
    
    await redis.initialize();
    logger.info('Redis connected successfully');
    
    // Initialize role service (sets up default roles)
    await roleService.initialize();
    logger.info('Role service initialized successfully');
    
    logger.info('Application initialized successfully');
    return true;
  } catch (error) {
    logger.error('Failed to initialize application:', error);
    return false;
  }
};

// Expose initialization function
app.initialize = initializeApp;

module.exports = app;