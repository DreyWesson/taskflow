// // // /**
// // //  * Express application setup
// // //  */
// // // const express = require('express');
// // // const cors = require('cors');
// // // const helmet = require('helmet');
// // // const morgan = require('morgan');
// // // const { environment } = require('./config');
// // // const logger = require('./utils/logger');
// // // const { ApplicationError } = require('./errors');

// // // // Create Express application
// // // const app = express();

// // // /**
// // //  * Middleware setup
// // //  */
// // // // Security middleware
// // // app.use(helmet());

// // // // Enable CORS
// // // app.use(cors());

// // // // Body parser middleware
// // // app.use(express.json());
// // // app.use(express.urlencoded({ extended: true }));

// // // // Logging middleware
// // // app.use(
// // //   morgan(environment.isProduction() ? 'combined' : 'dev', {
// // //     stream: {
// // //       write: (message) => logger.info(message.trim()),
// // //     },
// // //   }),
// // // );

// // // // API health check endpoint
// // // app.get('/health', (req, res) => {
// // //   res.status(200).json({
// // //     status: 'ok',
// // //     timestamp: new Date().toISOString(),
// // //     service: 'rsvp-service',
// // //     version: process.env.npm_package_version || '1.0.0',
// // //   });
// // // });

// // // // API routes will be mounted here in the future
// // // // app.use(`${environment.API_PREFIX}/organizations`, organizationRoutes);
// // // // app.use(`${environment.API_PREFIX}/events`, eventRoutes);
// // // // app.use(`${environment.API_PREFIX}/guests`, guestRoutes);
// // // // app.use(`${environment.API_PREFIX}/rsvps`, rsvpRoutes);

// // // // 404 handler
// // // app.use((req, res, next) => {
// // //   const error = new ApplicationError(`Not found: ${req.originalUrl}`, 404);
// // //   next(error);
// // // });

// // // // Global error handler
// // // // eslint-disable-next-line no-unused-vars
// // // app.use((err, req, res, next) => {
// // //   const statusCode = err.statusCode || 500;
// // //   const isProduction = environment.isProduction();
  
// // //   logger.error(err.message, {
// // //     url: req.originalUrl,
// // //     method: req.method,
// // //     statusCode,
// // //     stack: err.stack,
// // //   });
  
// // //   res.status(statusCode).json({
// // //     error: {
// // //       message: err.message,
// // //       ...(err.metadata && { details: err.metadata }),
// // //       ...((!isProduction && err.stack) && { stack: err.stack.split('\n') }),
// // //     },
// // //     status: statusCode,
// // //     timestamp: new Date().toISOString(),
// // //   });
// // // });

// // // module.exports = app;

// // /**
// //  * Express application setup
// //  */
// // const express = require('express');
// // const cors = require('cors');
// // const helmet = require('helmet');
// // const morgan = require('morgan');
// // const { environment } = require('./config');
// // const logger = require('./utils/logger');
// // const { ApplicationError } = require('./errors');
// // const requestContext = require('./utils/RequestContext');
// // // const errorHandler = require('./middleware/errorHandler');

// // require('./models');

// // // Create Express application
// // const app = express();

// // /**
// //  * Middleware setup
// //  */

// // app.use(helmet()); // Security middleware
// // app.use(cors()); // Enable CORS for all routes
// // app.use(compression());
// // // Body parser middleware
// // app.use(express.json());
// // app.use(express.urlencoded({ extended: true }));

// // // Logging middleware
// // app.use(
// //   morgan(environment.isProduction() ? 'combined' : 'dev', {
// //     stream: {
// //       write: (message) => logger.info(message.trim()),
// //     },
// //   }),
// // );

// // app.use(requestContext.middleware.bind(requestContext));

// // // API health check endpoint
// // app.get('/health', (req, res) => {
// //   res.status(200).json({
// //     status: 'ok',
// //     timestamp: new Date().toISOString(),
// //     service: 'rsvp-service',
// //     version: process.env.npm_package_version || '1.0.0',
// //   });
// // });

// // // Version route
// // app.get('/version', (req, res) => {
// //   res.status(200).json({
// //     version: process.env.npm_package_version || '1.0.0',
// //     environment: process.env.NODE_ENV || 'development'
// //   });
// // });

// // // Test endpoint to verify enhanced database models
// // // app.get('/api/test', async (req, res, next) => {
// // //     try {
// // //       const { 
// // //         Organization, 
// // //         User, 
// // //         StaffPreference,
// // //         Event, 
// // //         Guest, 
// // //         RSVP, 
// // //         EventImage, 
// // //         ScheduleItem, 
// // //         EventSection,
// // //         FormConfig,
// // //         QRCode,
// // //         Attire,
// // //         CheckIn,
// // //         RegistryItem
// // //       } = require('./models');
      
// // //       // Get all organizations with theme settings
// // //       const organizations = await Organization.findAll({
// // //         attributes: ['id', 'name', 'slug', 'email', 'isActive', 'defaultThemeSettings', 'plan', 'subscriptionStatus'],
// // //       });
      
// // //       // Get all users
// // //       const users = await User.findAll({
// // //         attributes: ['id', 'email', 'firstName', 'lastName', 'role', 'status'],
// // //         limit: 5,
// // //       });
      
// // //       // Get staff preferences
// // //       const staffPreferences = await StaffPreference.findAll({
// // //         attributes: ['id', 'userId', 'theme', 'accentColor', 'language'],
// // //         limit: 5,
// // //       });
      
// // //       // Get all events with rich details
// // //       const events = await Event.findAll({
// // //         attributes: ['id', 'title', 'slug', 'eventType', 'themeColor', 'fontFamily', 'startDate', 'endDate', 'status', 'visibility'],
// // //         limit: 5,
// // //       });
      
// // //       // Get event images
// // //       const eventImages = await EventImage.findAll({
// // //         attributes: ['id', 'eventId', 'url', 'caption', 'type', 'order'],
// // //         limit: 10,
// // //       });
      
// // //       // Get schedule items
// // //       const scheduleItems = await ScheduleItem.findAll({
// // //         attributes: ['id', 'eventId', 'title', 'date', 'startTime', 'endTime', 'locationName'],
// // //         limit: 10,
// // //       });
      
// // //       // Get event sections
// // //       const eventSections = await EventSection.findAll({
// // //         attributes: ['id', 'eventId', 'type', 'title', 'isEnabled', 'order'],
// // //         limit: 10,
// // //       });
      
// // //       // Get form configurations
// // //       const formConfigs = await FormConfig.findAll({
// // //         attributes: ['id', 'eventId', 'version', 'isActive'],
// // //         limit: 5,
// // //       });
      
// // //       // Get attire options
// // //       const attires = await Attire.findAll({
// // //         attributes: ['id', 'eventId', 'scheduleItemId', 'title', 'isAsoEbi', 'orderDeadline'],
// // //         limit: 5,
// // //       });
      
// // //       // Get QR codes
// // //       const qrCodes = await QRCode.findAll({
// // //         attributes: ['id', 'organizationId', 'eventId', 'type', 'publicCode', 'status'],
// // //         limit: 5,
// // //       });
      
// // //       // Get registry items
// // //       const registryItems = await RegistryItem.findAll({
// // //         attributes: ['id', 'eventId', 'type', 'name', 'status'],
// // //         limit: 10,
// // //       });
      
// // //       // Get all enhanced guests
// // //       const guests = await Guest.findAll({
// // //         attributes: [
// // //           'id', 'firstName', 'lastName', 'email', 'invitationStatus', 
// // //           'type', 'coupleConnection', 'relationshipCategory', 'group', 
// // //           'table', 'isVIP', 'ageGroup'
// // //         ],
// // //         limit: 10,
// // //       });
      
// // //       // Get all enhanced RSVPs
// // //       const rsvps = await RSVP.findAll({
// // //         attributes: ['id', 'guestId', 'eventId', 'status', 'responseDate', 'scheduleItems', 'mealPreferences'],
// // //         limit: 10,
// // //       });
      
// // //       // Get check-ins
// // //       const checkIns = await CheckIn.findAll({
// // //         attributes: ['id', 'guestId', 'eventId', 'scheduleItemId', 'checkInTime', 'checkInMethod', 'status'],
// // //         limit: 10,
// // //       });
      
// // //       // Get guests with their RSVPs and check-in data
// // //       const guestsWithDetails = await Guest.findAll({
// // //         include: [
// // //           {
// // //             model: RSVP,
// // //             attributes: ['status', 'responseDate', 'scheduleItems']
// // //           },
// // //           {
// // //             model: CheckIn,
// // //             attributes: ['checkInTime', 'checkInMethod', 'status']
// // //           },
// // //           {
// // //             model: Guest,
// // //             as: 'plusOnes',
// // //             attributes: ['id', 'firstName', 'lastName']
// // //           }
// // //         ],
// // //         where: { type: 'primary' },
// // //         limit: 5,
// // //       });
      
// // //       // Get events with schedule items and sections
// // //       const eventsWithDetails = await Event.findAll({
// // //         include: [
// // //           {
// // //             model: ScheduleItem,
// // //             attributes: ['id', 'title', 'date', 'startTime', 'endTime']
// // //           },
// // //           {
// // //             model: EventSection,
// // //             attributes: ['id', 'type', 'title']
// // //           },
// // //           {
// // //             model: EventImage,
// // //             attributes: ['id', 'url', 'type'],
// // //             where: { type: 'cover' },
// // //             required: false
// // //           }
// // //         ],
// // //         limit: 2,
// // //       });
      
// // //       // Return comprehensive test data
// // //       res.status(200).json({
// // //         status: 'success',
// // //         data: {
// // //           organizations,
// // //           users,
// // //           staffPreferences,
// // //           events,
// // //           eventImages,
// // //           scheduleItems,
// // //           eventSections,
// // //           formConfigs,
// // //           attires,
// // //           qrCodes,
// // //           registryItems,
// // //           guests,
// // //           rsvps,
// // //           checkIns,
// // //           relationships: {
// // //             guestsWithDetails,
// // //             eventsWithDetails
// // //           }
// // //         },
// // //       });
// // //     } catch (error) {
// // //       next(error);
// // //     }
// // //   });

// // // API routes will be mounted here in the future
// // // app.use(`${environment.API_PREFIX}/organizations`, organizationRoutes);
// // // app.use(`${environment.API_PREFIX}/events`, eventRoutes);
// // // app.use(`${environment.API_PREFIX}/guests`, guestRoutes);
// // // app.use(`${environment.API_PREFIX}/rsvps`, rsvpRoutes);

// // // 404 handler
// // app.use((req, res, next) => {
// //   const error = new ApplicationError(`Not found: ${req.originalUrl}`, 404);
// //   next(error);
// // });

// // // Global error handler
// // // eslint-disable-next-line no-unused-vars
// // app.use((err, req, res, next) => {
// //   const statusCode = err.statusCode || 500;
// //   const isProduction = environment.isProduction();
  
// //   logger.error(err.message, {
// //     url: req.originalUrl,
// //     method: req.method,
// //     statusCode,
// //     stack: err.stack,
// //   });
  
// //   res.status(statusCode).json({
// //     error: {
// //       message: err.message,
// //       ...(err.metadata && { details: err.metadata }),
// //       ...((!isProduction && err.stack) && { stack: err.stack.split('\n') }),
// //     },
// //     status: statusCode,
// //     timestamp: new Date().toISOString(),
// //   });
// // });

// // module.exports = app;

// const express = require('express');
// const cors = require('cors');
// const helmet = require('helmet');
// const compression = require('compression');
// const morgan = require('morgan');
// const { json, urlencoded } = require('body-parser');
// const requestContext = require('./utils/RequestContext');
// const errorHandler = require('./middleware/errorHandler');
// const logger = require('./utils/logger');
// const swaggerUi = require('swagger-ui-express');
// const swaggerSpec = require('./config/swagger');

// // Import Sequelize models to ensure they're initialized
// require('./models');

// // Create Express app
// const app = express();

// // Apply global middleware
// app.use(helmet()); // Security headers
// app.use(cors()); // Enable CORS for all routes
// app.use(compression()); // Compress responses
// app.use(json({ limit: '1mb' })); // Parse JSON bodies
// app.use(urlencoded({ extended: true })); // Parse URL-encoded bodies

// // Request logging with Morgan
// app.use(morgan('combined', {
//   stream: {
//     write: (message) => logger.info(message.trim())
//   }
// }));

// // Initialize request context
// app.use(requestContext.middleware.bind(requestContext));

// // Use mock authentication in development
// if (process.env.NODE_ENV === 'development') {
//   const mockAuth = require('./middleware/mockAuthMiddleware');
//   app.use(mockAuth);
// }


// // Swagger UI
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
//   explorer: true,
//   customCss: '.swagger-ui .topbar { display: none }',
//   swaggerOptions: {
//     persistAuthorization: true
//   }
// }));

// // Serve OpenAPI spec as JSON
// app.get('/api-docs.json', (req, res) => {
//   res.setHeader('Content-Type', 'application/json');
//   res.send(swaggerSpec);
// });

// // Health check route
// app.get('/health', (req, res) => {
//   res.status(200).json({
//     status: 'ok',
//     timestamp: new Date().toISOString()
//   });
// });

// // Version route
// app.get('/version', (req, res) => {
//   res.status(200).json({
//     version: process.env.npm_package_version || '1.0.0',
//     environment: process.env.NODE_ENV || 'development'
//   });
// });

// // API routes will be mounted here
// app.use('/api/v1', require('./routes'));

// // 404 handler
// app.use((req, res) => {
//   res.status(404).json({
//     status: 'error',
//     message: `Route ${req.path} not found`
//   });
// });

// // Global error handler
// app.use(errorHandler);

// module.exports = app;

// In app.js - Update the existing file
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
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  swaggerOptions: {
    persistAuthorization: true
  }
}));

// Serve OpenAPI spec as JSON
app.get('/api-docs.json', (req, res) => {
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