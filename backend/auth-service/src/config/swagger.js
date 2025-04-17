/**
 * Swagger configuration for Authentication Service
 * Main entry point for Swagger setup
 */
const swaggerJsDoc = require('swagger-jsdoc');
const config = require('./index.js');
const basicInfo = require('../../docs/basicInfo.js');
const servers = require('../../docs/servers.js');
const components = require('../../docs/components.js');
const tags = require('../../docs/tags.js');
const paths = require('../../docs/paths.js');

// Swagger definition object
const swaggerDefinition = {
  openapi: '3.0.0',
  info: basicInfo,
  servers: servers(config),
  components: components,
  paths: paths,
  tags: tags
};

// Options for swagger jsdoc
const options = {
  definition: swaggerDefinition,
  apis: ['./routes/*.js'], // Path to the API routes
  failOnErrors: true // Throw errors if documentation is invalid
};

// Initialize swagger-jsdoc
const swaggerSpec = swaggerJsDoc(options);

/**
 * Validate Swagger documentation for common issues
 * @returns {boolean} True if validation passes
 */
const validateSwaggerSpec = () => {
  try {
    // Basic validation
    if (!swaggerSpec || !swaggerSpec.paths || Object.keys(swaggerSpec.paths).length === 0) {
      console.warn('Swagger specification appears empty or has no paths');
      return false;
    }
    
    // Check for required components
    if (!swaggerSpec.components || !swaggerSpec.components.schemas) {
      console.warn('Swagger specification is missing schemas definition');
      return false;
    }
    
    // Check for common issues
    const paths = Object.keys(swaggerSpec.paths);
    for (const path of paths) {
      if (!path.startsWith('/')) {
        console.warn(`Path "${path}" does not start with a forward slash`);
      }
      
      const methods = Object.keys(swaggerSpec.paths[path]);
      for (const method of methods) {
        const operation = swaggerSpec.paths[path][method];
        
        // Check for operation ID
        if (!operation.operationId) {
          console.warn(`Operation ID missing for ${method.toUpperCase()} ${path}`);
        }
        
        // Check for tags
        if (!operation.tags || operation.tags.length === 0) {
          console.warn(`Tags missing for ${method.toUpperCase()} ${path}`);
        }
        
        // Check for responses
        if (!operation.responses || Object.keys(operation.responses).length === 0) {
          console.warn(`Responses missing for ${method.toUpperCase()} ${path}`);
        }
      }
    }
    
    console.log('Swagger specification validation completed');
    return true;
  } catch (error) {
    console.error('Swagger validation error:', error);
    return false;
  }
};

module.exports = {
  swaggerSpec,
  validateSwaggerSpec
};