// // // // const swaggerUi = require('swagger-ui-express');
// // // // const { swaggerSpec } = require('../config/swagger');

// // // // /**
// // // //  * Middleware to serve Swagger UI and documentation
// // // //  * @param {Express} app - Express application instance
// // // //  * @param {Object} options - Configuration options
// // // //  * @param {string} options.route - Route path for Swagger UI (default: '/api-docs')
// // // //  * @param {boolean} options.serveJson - Whether to serve Swagger JSON at /api-docs.json (default: true)
// // // //  * @param {boolean} options.enableInProduction - Whether to enable Swagger in production (default: false)
// // // //  */
// // // // const setupSwagger = (app, options = {}) => {
// // // //   const {
// // // //     route = '/api-docs',
// // // //     serveJson = true,
// // // //     enableInProduction = false
// // // //   } = options;
  
// // // //   // Only serve Swagger in non-production environments, unless explicitly enabled
// // // //   const isProduction = process.env.NODE_ENV === 'production';
// // // //   if (isProduction && !enableInProduction) {
// // // //     console.log('Swagger UI is disabled in production environment');
// // // //     return;
// // // //   }
  
// // // //   // Set up Swagger UI options
// // // //   const swaggerUiOptions = {
// // // //     customCss: '.swagger-ui .topbar { display: none }',
// // // //     customSiteTitle: 'Authentication Service API Documentation',
// // // //     swaggerOptions: {
// // // //       persistAuthorization: true,
// // // //       displayRequestDuration: true,
// // // //       filter: true,
// // // //       tagsSorter: 'alpha',
// // // //       operationsSorter: 'alpha',
// // // //     }
// // // //   };
  
// // // //   // Serve Swagger UI
// // // //   app.use(route, swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
  
// // // //   // Serve Swagger JSON
// // // //   if (serveJson) {
// // // //     app.get(`${route}.json`, (req, res) => {
// // // //       res.setHeader('Content-Type', 'application/json');
// // // //       res.send(swaggerSpec);
// // // //     });
// // // //   }
  
// // // //   console.log(`Swagger UI available at ${route}`);
// // // // };

// // // // module.exports = setupSwagger;


// // // const swaggerUi = require('swagger-ui-express');
// // // const { swaggerSpec } = require('../config/swagger');

// // // // const setupSwagger = (app, options = {}) => {
// // // //   const {
// // // //     route = '/api-docs',
// // // //     serveJson = true,
// // // //     enableInProduction = false
// // // //   } = options;

// // // //   const isProduction = process.env.NODE_ENV === 'production';
  
// // // //   if (isProduction && !enableInProduction) {
// // // //     console.log('Swagger UI is disabled in production environment');
// // // //     return;
// // // //   }

// // // //   const swaggerUiOptions = {
// // // //     customCss: '.swagger-ui .topbar { display: none }',
// // // //     customSiteTitle: 'Authentication Service API Documentation',
// // // //     swaggerOptions: {
// // // //       persistAuthorization: true,
// // // //       displayRequestDuration: true,
// // // //       filter: true,
// // // //       tagsSorter: 'alpha',
// // // //       operationsSorter: 'alpha'
// // // //     }
// // // //   };

// // // //   // Serve Swagger UI
// // // //   app.use(route, swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

// // // //   // Serve Swagger JSON
// // // //   if (serveJson) {
// // // //     app.get(`${route}.json`, (req, res) => {
// // // //       res.setHeader('Content-Type', 'application/json');
// // // //       res.send(swaggerSpec);
// // // //     });
// // // //   }

// // // //   console.log(`Swagger UI available at ${route}`);
// // // // };

// // // const setupSwagger = (app, options = {}) => {
// // //   const {
// // //     route = '/api-docs',
// // //     serveJson = true,
// // //     enableInProduction = false
// // //   } = options;

// // //   const isProduction = process.env.NODE_ENV === 'production';
  
// // //   if (isProduction && !enableInProduction) {
// // //     console.log('Swagger UI is disabled in production environment');
// // //     return;
// // //   }

// // //   const swaggerUiOptions = {
// // //     customCss: '.swagger-ui .topbar { display: none }',
// // //     customSiteTitle: 'Authentication Service API Documentation',
// // //     swaggerOptions: {
// // //       persistAuthorization: true,
// // //       displayRequestDuration: true,
// // //       filter: true,
// // //       tagsSorter: 'alpha',
// // //       operationsSorter: 'alpha',
// // //       requestInterceptor: async (req) => {
// // //         // Only fetch CSRF token for mutating requests
// // //         if (['post', 'put', 'patch', 'delete'].includes(req.method.toLowerCase())) {
// // //           try {
// // //             // Make sure to use the correct path to your CSRF endpoint
// // //             const res = await fetch(`${config.server.apiBaseUrl}/csrf-token`, {
// // //               credentials: 'include'
// // //             });
// // //             console.log("\n\n\nDEBUG\n\n")
// // //             if (res.ok) {
// // //               const { csrfToken } = await res.json();
// // //               console.log("[ csrfToken ] ", csrfToken)
// // //               req.headers[config.security.csrf.headerName] = csrfToken;
// // //             }
// // //           } catch (error) {
// // //             console.error('Failed to fetch CSRF token:', error);
// // //           }
// // //         }
// // //         return req;
// // //       }
// // //     }
// // //   };

// // //   // Serve Swagger UI
// // //   app.use(route, swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

// // //   // Serve Swagger JSON
// // //   if (serveJson) {
// // //     app.get(`${route}.json`, (req, res) => {
// // //       res.setHeader('Content-Type', 'application/json');
// // //       res.send(swaggerSpec);
// // //     });
// // //   }

// // //   console.log(`Swagger UI available at ${route}`);
// // // };

// // // module.exports = setupSwagger;
// // const swaggerUi = require('swagger-ui-express');
// // const { swaggerSpec } = require('../config/swagger');
// // const config = require('../config'); // Make sure this is imported

// // const setupSwagger = (app, options = {}) => {
// //   const {
// //     route = '/api-docs',
// //     serveJson = true,
// //     enableInProduction = false
// //   } = options;
  
// //   const isProduction = process.env.NODE_ENV === 'production';
// //   if (isProduction && !enableInProduction) {
// //     console.log('Swagger UI is disabled in production environment');
// //     return;
// //   }
  
// //   const swaggerUiOptions = {
// //     customCss: '.swagger-ui .topbar { display: none }',
// //     customSiteTitle: 'Authentication Service API Documentation',
// //     swaggerOptions: {
// //       persistAuthorization: true,
// //       displayRequestDuration: true,
// //       filter: true,
// //       tagsSorter: 'alpha',
// //       operationsSorter: 'alpha',
// //       requestInterceptor: async (req) => {
// //         // Only fetch CSRF token for mutating requests
// //         if (['post', 'put', 'patch', 'delete'].includes(req.method.toLowerCase())) {
// //           try {
// //             // Get the current domain where Swagger UI is running
// //             const baseUrl = window.location.origin;
// //             const csrfEndpoint = `${baseUrl}${config.server.apiBaseUrl}/csrf-token`;
            
// //             console.log("Fetching CSRF token from:", csrfEndpoint);
            
// //             const res = await fetch(csrfEndpoint, {
// //               credentials: 'include'
// //             });
            
// //             if (res.ok) {
// //               const { csrfToken } = await res.json();
// //               console.log("[ csrfToken ] ", csrfToken);
// //               req.headers[config.security.csrf.headerName] = csrfToken;
// //             } else {
// //               console.error("Failed to fetch CSRF token:", res.status, res.statusText);
// //             }
// //           } catch (error) {
// //             console.error('Failed to fetch CSRF token:', error);
// //           }
// //         }
// //         return req;
// //       }
// //     }
// //   };
  
// //   // Serve Swagger UI
// //   app.use(route, swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
  
// //   // Serve Swagger JSON
// //   if (serveJson) {
// //     app.get(`${route}.json`, (req, res) => {
// //       res.setHeader('Content-Type', 'application/json');
// //       res.send(swaggerSpec);
// //     });
// //   }
  
// //   console.log(`Swagger UI available at ${route}`);
// // };

// // module.exports = setupSwagger;

// const swaggerUi = require('swagger-ui-express');
// const { swaggerSpec } = require('../config/swagger');
// const config = require('../config');

// const setupSwagger = (app, options = {}) => {
//   const {
//     route = '/api-docs',
//     serveJson = true,
//     enableInProduction = false
//   } = options;
  
//   const isProduction = process.env.NODE_ENV === 'production';
//   if (isProduction && !enableInProduction) {
//     console.log('Swagger UI is disabled in production environment');
//     return;
//   }
  
//   const swaggerUiOptions = {
//     customCss: '.swagger-ui .topbar { display: none }',
//     customSiteTitle: 'Authentication Service API Documentation',
//     swaggerOptions: {
//       persistAuthorization: true,
//       displayRequestDuration: true,
//       filter: true,
//       tagsSorter: 'alpha',
//       operationsSorter: 'alpha',
//       // This function runs after Swagger UI is fully loaded
//       onComplete: function() {
//         console.log("Swagger UI loaded, setting up CSRF token fetching");
        
//         // Store the original fetch function
//         const originalFetch = window.fetch;
        
//         // Override fetch to add CSRF token
//         window.fetch = async function(input, init = {}) {
//           // Only intercept if this is a mutating method
//           if (init.method && ['post', 'put', 'patch', 'delete'].includes(init.method.toLowerCase())) {
//             try {
//               // Get the base URL from window location
//               const baseUrl = window.location.origin;
//               const csrfEndpoint = `${baseUrl}${config.server.apiBaseUrl}/csrf-token`;
              
//               console.log("Fetching CSRF token from:", csrfEndpoint);
              
//               // Fetch the CSRF token using the original fetch
//               const tokenResponse = await originalFetch(csrfEndpoint, {
//                 credentials: 'include'
//               });
              
//               if (tokenResponse.ok) {
//                 const data = await tokenResponse.json();
//                 if (data.csrfToken) {
//                   console.log("CSRF token obtained:", data.csrfToken);
                  
//                   // Initialize headers object if needed
//                   init.headers = init.headers || {};
                  
//                   // Add the token to the request
//                   init.headers[config.security.csrf.headerName] = data.csrfToken;
                  
//                   // Make sure credentials are included
//                   init.credentials = 'include';
//                 }
//               } else {
//                 console.error("Failed to fetch CSRF token, status:", tokenResponse.status);
//               }
//             } catch (error) {
//               console.error("Error fetching CSRF token:", error);
//             }
//           }
          
//           // Proceed with the modified request
//           return originalFetch(input, init);
//         };
//       }
//     }
//   };
  
//   // Serve Swagger UI
//   app.use(route, swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
  
//   // Serve Swagger JSON
//   if (serveJson) {
//     app.get(`${route}.json`, (req, res) => {
//       res.setHeader('Content-Type', 'application/json');
//       res.send(swaggerSpec);
//     });
//   }
  
//   console.log(`Swagger UI available at ${route}`);
// };

// module.exports = setupSwagger;

const swaggerUi = require('swagger-ui-express');
const { swaggerSpec } = require('../config/swagger');
const config = require('../config');

const setupSwagger = (app, options = {}) => {
  const {
    route = '/api-docs',
    serveJson = true,
    enableInProduction = false
  } = options;
  
  const isProduction = process.env.NODE_ENV === 'production';
  if (isProduction && !enableInProduction) {
    console.log('Swagger UI is disabled in production environment');
    return;
  }
  
  // Modify your swagger spec to properly support CSRF auth
  swaggerSpec.components = swaggerSpec.components || {};
  swaggerSpec.components.securitySchemes = swaggerSpec.components.securitySchemes || {};
  
  // Ensure CSRF security scheme exists and is properly configured
  swaggerSpec.components.securitySchemes.csrf = {
    type: 'apiKey',
    in: 'header',
    name: config.security.csrf.headerName,
    description: 'CSRF token for request authentication. Get your token from the /csrf-token endpoint.'
  };
  
  // Add security requirement to all operations that need it
  if (swaggerSpec.paths) {
    Object.keys(swaggerSpec.paths).forEach(path => {
      const pathItem = swaggerSpec.paths[path];
      
      // Apply to post, put, delete, patch methods
      ['post', 'put', 'delete', 'patch'].forEach(method => {
        if (pathItem[method]) {
          pathItem[method].security = pathItem[method].security || [];
          
          // Only add csrf security if it's not already there
          if (!pathItem[method].security.some(sec => sec.csrf !== undefined)) {
            pathItem[method].security.push({ csrf: [] });
          }
        }
      });
    });
  }
  
  // Create a dedicated endpoint to get CSRF token
  app.get(`${route}/csrf-token`, async (req, res) => {
    try {
      // Get CSRF token using your existing endpoint
      const response = await fetch(`http://localhost:${process.env.PORT || 3000}${config.server.apiBaseUrl}/csrf-token`, {
        headers: {
          cookie: req.headers.cookie || ''
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch CSRF token: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Pass along the token and any cookies
      if (response.headers.get('set-cookie')) {
        res.setHeader('set-cookie', response.headers.get('set-cookie'));
      }
      
      res.json(data);
    } catch (err) {
      console.error('Error getting CSRF token:', err);
      res.status(500).json({ error: 'Failed to get CSRF token' });
    }
  });
  
  const swaggerUiOptions = {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Authentication Service API Documentation',
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha'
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