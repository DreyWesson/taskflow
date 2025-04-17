const express = require('express');
const session = require('express-session');
const RedisStore = require('connect-redis').default; // Correct import for v8+
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const path = require('path');

// Config and services
const config = require('./config');
const redis = require('./db/redis'); // Your existing Redis client
const postgres = require('./db/postgres');
const roleService = require('./services/role');
const logger = require('./utils/logger');

// Routes and middleware
const apiRoutes = require('./routes');
const { errorHandler } = require('./utils/apiError');
const securityHeadersMiddleware = require('./middlewares/security/securityHeadersMiddleware');
const csrfMiddleware = require('./middlewares/security/csrfMiddleware');
const rateLimitMiddleware = require('./middlewares/security/rateLimitMiddleware');
const inputSanitizationMiddleware = require('./middlewares/security/inputSanitizationMiddleware');
const authMiddleware = require('./middlewares/auth/authMiddleware');
const setupSwagger = require('./middlewares/swagger');

const app = express();

// =============================================
// Middleware Setup
// =============================================

// Request logging
app.use(morgan(config.server.isProduction ? 'combined' : 'dev', {
  stream: { write: message => logger.info(message.trim()) }
}));

// Security
app.use(helmet());
app.use(securityHeadersMiddleware());
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser(config.cookies.secret));
app.use(inputSanitizationMiddleware.sanitizeBody());
app.use(inputSanitizationMiddleware.sanitizeQuery());
app.use(inputSanitizationMiddleware.sanitizeParams());

// CORS
app.use(cors({
  origin: config.server.corsOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', config.security.csrf.headerName],
  credentials: true,
  maxAge: 86400
}));

// =============================================
// Session Setup (Fixed Part)
// =============================================
const initializeSession = async () => {
  try {
    const redisClient = await redis.initialize(); // Reuse your existing Redis client
    
    return session({
      store: new RedisStore({
        client: redisClient, // Your connected Redis client
        prefix: 'session:',
        ttl: config.redis.ttl.session
      }),
      secret: config.cookies.secret,
      name: 'sid',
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
  } catch (error) {
    logger.error('Redis session store failed. Using memory store:', error);
    return session({
      secret: config.cookies.secret,
      name: 'sid',
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: config.cookies.maxAge }
    });
  }
};

app.initialize = async () => {
  try {
    // Initialize session middleware first
    const sessionMiddleware = await initializeSession();
    app.use(sessionMiddleware);

    // Initialize other services
    await postgres.initialize();
    await roleService.initialize();

    // Security middleware
    if (config.security.rateLimit.enabled) app.use(rateLimitMiddleware.api());
    if (config.security.csrf.enabled) app.use(csrfMiddleware.csrfProtectionForMutatingRequests());
    
    app.use(authMiddleware.tokenRefresher());

    // Setup Swagger BEFORE API routes and 404 handler
    if (config.server.isDevelopment) {
      setupSwagger(app, { 
        route: `${config.server.apiBaseUrl}/api-docs`,
        enableInProduction: false 
      });
    }

    // API Routes
    app.use(config.server.apiBaseUrl, apiRoutes);

    // Error handling
    app.use((req, res, next) => {
      const error = new Error(`Not Found - ${req.originalUrl}`);
      error.status = 404;
      next(error);
    });

    app.use(errorHandler(true));

    logger.info('Application initialized successfully');
    return true;
  } catch (error) {
    logger.error('Failed to initialize application:', error);
    return false;
  }
};

module.exports = app;