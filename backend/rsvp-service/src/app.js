// /**
//  * Express application setup
//  */
// const express = require('express');
// const cors = require('cors');
// const helmet = require('helmet');
// const morgan = require('morgan');
// const { environment } = require('./config');
// const logger = require('./utils/logger');
// const { ApplicationError } = require('./errors');

// // Create Express application
// const app = express();

// /**
//  * Middleware setup
//  */
// // Security middleware
// app.use(helmet());

// // Enable CORS
// app.use(cors());

// // Body parser middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Logging middleware
// app.use(
//   morgan(environment.isProduction() ? 'combined' : 'dev', {
//     stream: {
//       write: (message) => logger.info(message.trim()),
//     },
//   }),
// );

// // API health check endpoint
// app.get('/health', (req, res) => {
//   res.status(200).json({
//     status: 'ok',
//     timestamp: new Date().toISOString(),
//     service: 'rsvp-service',
//     version: process.env.npm_package_version || '1.0.0',
//   });
// });

// // API routes will be mounted here in the future
// // app.use(`${environment.API_PREFIX}/organizations`, organizationRoutes);
// // app.use(`${environment.API_PREFIX}/events`, eventRoutes);
// // app.use(`${environment.API_PREFIX}/guests`, guestRoutes);
// // app.use(`${environment.API_PREFIX}/rsvps`, rsvpRoutes);

// // 404 handler
// app.use((req, res, next) => {
//   const error = new ApplicationError(`Not found: ${req.originalUrl}`, 404);
//   next(error);
// });

// // Global error handler
// // eslint-disable-next-line no-unused-vars
// app.use((err, req, res, next) => {
//   const statusCode = err.statusCode || 500;
//   const isProduction = environment.isProduction();
  
//   logger.error(err.message, {
//     url: req.originalUrl,
//     method: req.method,
//     statusCode,
//     stack: err.stack,
//   });
  
//   res.status(statusCode).json({
//     error: {
//       message: err.message,
//       ...(err.metadata && { details: err.metadata }),
//       ...((!isProduction && err.stack) && { stack: err.stack.split('\n') }),
//     },
//     status: statusCode,
//     timestamp: new Date().toISOString(),
//   });
// });

// module.exports = app;

/**
 * Express application setup
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { environment } = require('./config');
const logger = require('./utils/logger');
const { ApplicationError } = require('./errors');

// Create Express application
const app = express();

/**
 * Middleware setup
 */
// Security middleware
app.use(helmet());

// Enable CORS
app.use(cors());

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use(
  morgan(environment.isProduction() ? 'combined' : 'dev', {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  }),
);

// API health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'rsvp-service',
    version: process.env.npm_package_version || '1.0.0',
  });
});

// Test endpoint to verify database models
// app.get('/api/test', async (req, res, next) => {
//   try {
//     const { Organization, Event, Guest, RSVP } = require('./models');
    
//     // Get all organizations
//     const organizations = await Organization.findAll({
//       attributes: ['id', 'name', 'slug', 'email', 'isActive'],
//     });
    
//     // Get all events
//     const events = await Event.findAll({
//       attributes: ['id', 'title', 'slug', 'eventType', 'startDate', 'endDate'],
//       limit: 5,
//     });
    
//     // Get all guests
//     const guests = await Guest.findAll({
//       attributes: ['id', 'firstName', 'lastName', 'email', 'invitationStatus', 'type'],
//       limit: 10,
//     });
    
//     // Get all RSVPs
//     const rsvps = await RSVP.findAll({
//       attributes: ['id', 'guestId', 'status', 'responseDate'],
//       limit: 10,
//     });
    
//     res.status(200).json({
//       status: 'success',
//       data: {
//         organizations,
//         events,
//         guests,
//         rsvps,
//       },
//     });
//   } catch (error) {
//     next(error);
//   }
// });

// Test endpoint to verify enhanced database models
app.get('/api/test', async (req, res, next) => {
    try {
      const { 
        Organization, 
        User, 
        StaffPreference,
        Event, 
        Guest, 
        RSVP, 
        EventImage, 
        ScheduleItem, 
        EventSection,
        FormConfig,
        QRCode,
        Attire,
        CheckIn,
        RegistryItem
      } = require('./models');
      
      // Get all organizations with theme settings
      const organizations = await Organization.findAll({
        attributes: ['id', 'name', 'slug', 'email', 'isActive', 'defaultThemeSettings', 'plan', 'subscriptionStatus'],
      });
      
      // Get all users
      const users = await User.findAll({
        attributes: ['id', 'email', 'firstName', 'lastName', 'role', 'status'],
        limit: 5,
      });
      
      // Get staff preferences
      const staffPreferences = await StaffPreference.findAll({
        attributes: ['id', 'userId', 'theme', 'accentColor', 'language'],
        limit: 5,
      });
      
      // Get all events with rich details
      const events = await Event.findAll({
        attributes: ['id', 'title', 'slug', 'eventType', 'themeColor', 'fontFamily', 'startDate', 'endDate', 'status', 'visibility'],
        limit: 5,
      });
      
      // Get event images
      const eventImages = await EventImage.findAll({
        attributes: ['id', 'eventId', 'url', 'caption', 'type', 'order'],
        limit: 10,
      });
      
      // Get schedule items
      const scheduleItems = await ScheduleItem.findAll({
        attributes: ['id', 'eventId', 'title', 'date', 'startTime', 'endTime', 'locationName'],
        limit: 10,
      });
      
      // Get event sections
      const eventSections = await EventSection.findAll({
        attributes: ['id', 'eventId', 'type', 'title', 'isEnabled', 'order'],
        limit: 10,
      });
      
      // Get form configurations
      const formConfigs = await FormConfig.findAll({
        attributes: ['id', 'eventId', 'version', 'isActive'],
        limit: 5,
      });
      
      // Get attire options
      const attires = await Attire.findAll({
        attributes: ['id', 'eventId', 'scheduleItemId', 'title', 'isAsoEbi', 'orderDeadline'],
        limit: 5,
      });
      
      // Get QR codes
      const qrCodes = await QRCode.findAll({
        attributes: ['id', 'organizationId', 'eventId', 'type', 'publicCode', 'status'],
        limit: 5,
      });
      
      // Get registry items
      const registryItems = await RegistryItem.findAll({
        attributes: ['id', 'eventId', 'type', 'name', 'status'],
        limit: 10,
      });
      
      // Get all enhanced guests
      const guests = await Guest.findAll({
        attributes: [
          'id', 'firstName', 'lastName', 'email', 'invitationStatus', 
          'type', 'coupleConnection', 'relationshipCategory', 'group', 
          'table', 'isVIP', 'ageGroup'
        ],
        limit: 10,
      });
      
      // Get all enhanced RSVPs
      const rsvps = await RSVP.findAll({
        attributes: ['id', 'guestId', 'eventId', 'status', 'responseDate', 'scheduleItems', 'mealPreferences'],
        limit: 10,
      });
      
      // Get check-ins
      const checkIns = await CheckIn.findAll({
        attributes: ['id', 'guestId', 'eventId', 'scheduleItemId', 'checkInTime', 'checkInMethod', 'status'],
        limit: 10,
      });
      
      // Get guests with their RSVPs and check-in data
      const guestsWithDetails = await Guest.findAll({
        include: [
          {
            model: RSVP,
            attributes: ['status', 'responseDate', 'scheduleItems']
          },
          {
            model: CheckIn,
            attributes: ['checkInTime', 'checkInMethod', 'status']
          },
          {
            model: Guest,
            as: 'plusOnes',
            attributes: ['id', 'firstName', 'lastName']
          }
        ],
        where: { type: 'primary' },
        limit: 5,
      });
      
      // Get events with schedule items and sections
      const eventsWithDetails = await Event.findAll({
        include: [
          {
            model: ScheduleItem,
            attributes: ['id', 'title', 'date', 'startTime', 'endTime']
          },
          {
            model: EventSection,
            attributes: ['id', 'type', 'title']
          },
          {
            model: EventImage,
            attributes: ['id', 'url', 'type'],
            where: { type: 'cover' },
            required: false
          }
        ],
        limit: 2,
      });
      
      // Return comprehensive test data
      res.status(200).json({
        status: 'success',
        data: {
          organizations,
          users,
          staffPreferences,
          events,
          eventImages,
          scheduleItems,
          eventSections,
          formConfigs,
          attires,
          qrCodes,
          registryItems,
          guests,
          rsvps,
          checkIns,
          relationships: {
            guestsWithDetails,
            eventsWithDetails
          }
        },
      });
    } catch (error) {
      next(error);
    }
  });

// API routes will be mounted here in the future
// app.use(`${environment.API_PREFIX}/organizations`, organizationRoutes);
// app.use(`${environment.API_PREFIX}/events`, eventRoutes);
// app.use(`${environment.API_PREFIX}/guests`, guestRoutes);
// app.use(`${environment.API_PREFIX}/rsvps`, rsvpRoutes);

// 404 handler
app.use((req, res, next) => {
  const error = new ApplicationError(`Not found: ${req.originalUrl}`, 404);
  next(error);
});

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const isProduction = environment.isProduction();
  
  logger.error(err.message, {
    url: req.originalUrl,
    method: req.method,
    statusCode,
    stack: err.stack,
  });
  
  res.status(statusCode).json({
    error: {
      message: err.message,
      ...(err.metadata && { details: err.metadata }),
      ...((!isProduction && err.stack) && { stack: err.stack.split('\n') }),
    },
    status: statusCode,
    timestamp: new Date().toISOString(),
  });
});

module.exports = app;