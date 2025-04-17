// /**
//  * Swagger configuration for Authentication Service
//  * Main entry point for Swagger setup
//  */
// const swaggerJsDoc = require('swagger-jsdoc');
// const config = require('./index.js');
// const basicInfo = require('../../docs/basicInfo.js');
// const servers = require('../../docs/servers.js');
// const components = require('../../docs/components.js');
// const tags = require('../../docs/tags.js');
// const paths = require('../../docs/paths.js');

// // Swagger definition object
// const swaggerDefinition = {
//   openapi: '3.0.0',
//   info: basicInfo,
//   servers: servers(config),
//   components: components,
//   paths: paths,
//   tags: tags
// };

// // Options for swagger jsdoc
// const options = {
//   definition: swaggerDefinition,
//   apis: ['./routes/*.js'], // Path to the API routes
//   failOnErrors: true // Throw errors if documentation is invalid
// };

// // Initialize swagger-jsdoc
// const swaggerSpec = swaggerJsDoc(options);

// /**
//  * Validate Swagger documentation for common issues
//  * @returns {boolean} True if validation passes
//  */
// const validateSwaggerSpec = () => {
//   try {
//     // Basic validation
//     if (!swaggerSpec || !swaggerSpec.paths || Object.keys(swaggerSpec.paths).length === 0) {
//       console.warn('Swagger specification appears empty or has no paths');
//       return false;
//     }
    
//     // Check for required components
//     if (!swaggerSpec.components || !swaggerSpec.components.schemas) {
//       console.warn('Swagger specification is missing schemas definition');
//       return false;
//     }
    
//     // Check for common issues
//     const paths = Object.keys(swaggerSpec.paths);
//     for (const path of paths) {
//       if (!path.startsWith('/')) {
//         console.warn(`Path "${path}" does not start with a forward slash`);
//       }
      
//       const methods = Object.keys(swaggerSpec.paths[path]);
//       for (const method of methods) {
//         const operation = swaggerSpec.paths[path][method];
        
//         // Check for operation ID
//         if (!operation.operationId) {
//           console.warn(`Operation ID missing for ${method.toUpperCase()} ${path}`);
//         }
        
//         // Check for tags
//         if (!operation.tags || operation.tags.length === 0) {
//           console.warn(`Tags missing for ${method.toUpperCase()} ${path}`);
//         }
        
//         // Check for responses
//         if (!operation.responses || Object.keys(operation.responses).length === 0) {
//           console.warn(`Responses missing for ${method.toUpperCase()} ${path}`);
//         }
//       }
//     }
    
//     console.log('Swagger specification validation completed');
//     return true;
//   } catch (error) {
//     console.error('Swagger validation error:', error);
//     return false;
//   }
// };

// module.exports = {
//   swaggerSpec,
//   validateSwaggerSpec
// };
const swaggerJsDoc = require('swagger-jsdoc');
const config = require('./index.js');
const path = require('path');
const glob = require('glob');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Authentication Service API',
    version: '1.0.0',
    description: 'API documentation for Authentication Microservice',
    contact: {
      name: 'API Support',
      email: 'support@yourcompany.com'
    }
  },
  servers: [
    {
      url: config.server.apiBaseUrl,
      description: 'Primary API Server'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      },
      csrf: {
        type: 'apiKey',
        in: 'header',
        name: config.security.csrf.headerName
      }
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique identifier for the user'
          },
          email: {
            type: 'string',
            description: 'User email address'
          },
          firstName: {
            type: 'string',
            description: 'User first name'
          },
          lastName: {
            type: 'string',
            description: 'User last name'
          },
          isActive: {
            type: 'boolean',
            description: 'User account status'
          },
          isEmailVerified: {
            type: 'boolean',
            description: 'Email verification status'
          }
        }
      },
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'object',
            properties: {
              code: {
                type: 'string',
                description: 'Error code'
              },
              message: {
                type: 'string',
                description: 'Error message'
              },
              details: {
                type: 'object',
                description: 'Additional error details'
              }
            }
          }
        }
      }
    },
    responses: {
      Unauthorized: {
        description: 'Authentication is required or has failed',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Error'
            }
          }
        }
      },
      Forbidden: {
        description: 'User does not have permission to access this resource',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Error'
            }
          }
        }
      },
      NotFound: {
        description: 'The requested resource was not found',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Error'
            }
          }
        }
      }
    }
  },
  tags: [
    { name: 'Authentication', description: 'User authentication operations' },
    { name: 'Users', description: 'User management operations' },
    { name: 'Roles', description: 'Role management operations' }
  ]
};


const routes = glob.sync(path.join(__dirname, '..', 'routes', '*.js'));
console.log('[ GLOB FIXED ]:', routes);

const options = {
  definition: swaggerDefinition,
  apis: routes // Path to the API route files
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = {
  swaggerSpec
};