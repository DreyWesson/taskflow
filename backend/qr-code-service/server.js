// server.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const winston = require('winston');
const morgan = require('morgan');
const { createClient } = require('redis');
const config = require('./config');
const qrRouter = require('./routes/qrRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');
const { authMiddleware } = require('./middleware/authMiddleware');
const { getHealth } = require('./controllers/healthController');

// Initialize logger
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  defaultMeta: { service: 'qr-code-service' },
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Initialize Redis client
const redisClient = createClient({
  url: config.REDIS_URL
});

(async () => {
  try {
    await redisClient.connect();
    logger.info('Redis client connected');
  } catch (err) {
    logger.error('Redis connection error:', err);
  }
})();

// Initialize Express app
const app = express();

// Set up rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});

// Swagger definition
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'QR Code Service API',
      version: '1.0.0',
      description: 'API for generating and validating QR codes for event management',
      contact: {
        name: 'API Support',
        email: 'support@oporify.com',
      },
    },
    servers: [
      {
        url: `http://localhost:${config.PORT}`,
        description: 'Development server',
      },
      {
        url: 'https://api.oporify.com/qr-service',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./routes/*.js', './models/*.js', './controllers/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Middleware
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));
app.use('/api/v1/qr', limiter);

// Make Redis client available to routes
app.use((req, res, next) => {
  req.redisClient = redisClient;
  req.logger = logger;
  next();
});

// Routes
// middleware/authMiddleware.js

// TEMPORARY FAKE AUTH MIDDLEWARE
function fakeAuthMiddleware(req, res, next) {
  // Simulate a decoded user object (you can customize this)
  req.user = {
    id: 'fake-user-id',
    email: 'fakeuser@example.com',
    role: 'admin'
  };

  // Continue to the next middleware or route
  next();
}

module.exports = { authMiddleware };

// app.use('/api/v1/qr', authMiddleware, qrRouter);
app.use('/api/v1/qr', fakeAuthMiddleware, qrRouter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check endpoint (no auth required)
app.get('/health', getHealth);

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = config.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`QR Code Service running on port ${PORT}`);
});

module.exports = app;