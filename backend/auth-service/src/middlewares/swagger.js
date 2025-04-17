const swaggerUi = require('swagger-ui-express');
const { swaggerSpec } = require('../config/swagger');

/**
 * Middleware to serve Swagger UI and documentation
 * @param {Express} app - Express application instance
 * @param {Object} options - Configuration options
 * @param {string} options.route - Route path for Swagger UI (default: '/api-docs')
 * @param {boolean} options.serveJson - Whether to serve Swagger JSON at /api-docs.json (default: true)
 * @param {boolean} options.enableInProduction - Whether to enable Swagger in production (default: false)
 */
const setupSwagger = (app, options = {}) => {
  const {
    route = '/api-docs',
    serveJson = true,
    enableInProduction = false
  } = options;
  
  // Only serve Swagger in non-production environments, unless explicitly enabled
  const isProduction = process.env.NODE_ENV === 'production';
  if (isProduction && !enableInProduction) {
    console.log('Swagger UI is disabled in production environment');
    return;
  }
  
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
  app.use(route, swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
  
  // Serve Swagger JSON
  if (serveJson) {
    app.get(`${route}.json`, (req, res) => {
      res.setHeader('Content-Type', 'application/json');
      res.send(swaggerSpec);
    });
  }
  
  console.log(`Swagger UI available at ${route}`);
};

module.exports = setupSwagger;