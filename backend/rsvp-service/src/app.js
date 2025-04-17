const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const { json, urlencoded } = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const requestIdMiddleware = require('./middleware/requestIdMiddleware');
const requestContext = require('./utils/RequestContext');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');
const { xssProtection } = require('./middleware/securityMiddleware');
const healthRoutes = require('./routes/healthRoutes');

// Import Sequelize models to ensure they're initialized
require('./models');

// Create Express app
const app = express();

// Apply global middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS for all routes
app.use(compression()); // Compress responses
app.use(json({ limit: '1mb' })); // Parse JSON bodies
app.use(urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(xssProtection); // XSS protection
app.use(requestIdMiddleware); // Add request ID tracking

// Request logging with Morgan and custom format that includes request ID
app.use(morgan((tokens, req, res) => {
  return JSON.stringify({
    method: tokens.method(req, res),
    url: tokens.url(req, res),
    status: tokens.status(req, res),
    responseTime: tokens['response-time'](req, res) + 'ms',
    requestId: req.requestId,
    timestamp: new Date().toISOString()
  });
}, {
  stream: {
    write: (message) => logger.info(message.trim())
  }
}));

// Initialize request context
app.use(requestContext.middleware.bind(requestContext));

// Use mock authentication in development
if (process.env.NODE_ENV === 'development') {
  const mockAuth = require('./middleware/mockAuthMiddleware');
  app.use(mockAuth);
}

// Swagger UI
app.use('/api/v1/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  swaggerOptions: {
    persistAuthorization: true
  }
}));

// Serve OpenAPI spec as JSON
app.get('/api/v1/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// Health check route (no authentication required)
app.use('/health', healthRoutes);

// API routes 
app.use('/api/v1', require('./routes'));

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.path} not found`
  });
});

// Global error handler
app.use(errorHandler);

module.exports = app;