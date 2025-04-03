const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
const YAML = require('yamljs');
const fs = require('fs');

// Define Swagger options
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Authentication Service API',
      version: '1.0.0',
      description: 'API documentation for the Authentication Service',
    },
  },
  // Path to the API docs
  apis: [
    path.resolve(__dirname, '../../docs/swagger.yaml'),
    path.resolve(__dirname, '../../docs/paths/*.yaml'),
    path.resolve(__dirname, '../../docs/schemas/*.yaml'),
    path.resolve(__dirname, '../../docs/security.yaml'),
    path.resolve(__dirname, '../../docs/parameters.yaml'),
    path.resolve(__dirname, '../../docs/responses.yaml'),
    // Include JSDoc routes as well
    path.resolve(__dirname, '../routes/*.js'),
    path.resolve(__dirname, '../controllers/*.js'),
    path.resolve(__dirname, '../models/*.js'),
  ],
};

// Initialize swagger-jsdoc
const swaggerSpec = swaggerJsdoc(swaggerOptions);


// Function to generate and save the full Swagger specification as a file
const generateSwaggerFile = (outputPath = path.resolve(__dirname, '../../dist/swagger.json')) => {
  // Ensure directory exists
  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Write the swagger specification to a file
  fs.writeFileSync(
    outputPath,
    JSON.stringify(swaggerSpec, null, 2)
  );
  
  console.log(`Swagger specification written to ${outputPath}`);
  
  // Also generate a YAML version
  const yamlOutputPath = outputPath.replace('.json', '.yaml');
  fs.writeFileSync(
    yamlOutputPath,
    YAML.stringify(swaggerSpec, 10, 2)
  );
  
  console.log(`Swagger specification written to ${yamlOutputPath}`);
};

// Validate the Swagger specification
const validateSwaggerSpec = () => {
  // Basic validation - check for required fields
  if (!swaggerSpec.openapi) {
    console.error('Error: Missing OpenAPI version');
    return false;
  }
  
  if (!swaggerSpec.info || !swaggerSpec.info.title || !swaggerSpec.info.version) {
    console.error('Error: Missing API info (title or version)');
    return false;
  }
  
  if (!swaggerSpec.paths || Object.keys(swaggerSpec.paths).length === 0) {
    console.error('Warning: No API paths defined');
  }
  
  // Check for duplicate operation IDs
  const operationIds = new Set();
  let hasDuplicates = false;
  
  Object.keys(swaggerSpec.paths).forEach(path => {
    const pathObj = swaggerSpec.paths[path];
    Object.keys(pathObj).forEach(method => {
      if (method !== 'parameters') {  // Skip non-operation properties
        const operation = pathObj[method];
        if (operation.operationId) {
          if (operationIds.has(operation.operationId)) {
            console.error(`Error: Duplicate operation ID '${operation.operationId}'`);
            hasDuplicates = true;
          } else {
            operationIds.add(operation.operationId);
          }
        }
      }
    });
  });
  
  return !hasDuplicates;
};

module.exports = {
  swaggerSpec,
  generateSwaggerFile,
  validateSwaggerSpec,
};