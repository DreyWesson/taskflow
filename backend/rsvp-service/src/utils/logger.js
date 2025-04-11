// /**
//  * Logger utility module using Winston
//  */
// const winston = require('winston');
// const { isProduction } = require('../config/environment');

// /**
//  * Define the custom format for the logger
//  */
// const logFormat = winston.format.combine(
//   winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
//   winston.format.errors({ stack: true }),
//   winston.format.printf((info) => {
//     const { timestamp, level, message, stack, ...meta } = info;
//     let logMessage = `${timestamp} [${level.toUpperCase()}]: ${message}`;
    
//     // Add metadata if present
//     if (Object.keys(meta).length > 0) {
//       logMessage += ` ${JSON.stringify(meta)}`;
//     }
    
//     // Add stack trace for errors
//     if (stack) {
//       logMessage += `\n${stack}`;
//     }
    
//     return logMessage;
//   }),
// );

// /**
//  * Configure the transports for the logger
//  */
// const transports = [
//   // Console transport
//   new winston.transports.Console({
//     format: winston.format.combine(
//       winston.format.colorize(),
//       logFormat,
//     ),
//   }),
// ];

// // Add file transport in production
// if (isProduction()) {
//   transports.push(
//     new winston.transports.File({
//       filename: 'logs/error.log',
//       level: 'error',
//       format: logFormat,
//       maxsize: 5242880, // 5MB
//       maxFiles: 5,
//     }),
//     new winston.transports.File({
//       filename: 'logs/combined.log',
//       format: logFormat,
//       maxsize: 5242880, // 5MB
//       maxFiles: 5,
//     }),
//   );
// }

// /**
//  * Create the logger instance
//  */
// const logger = winston.createLogger({
//   level: process.env.LOG_LEVEL || 'info',
//   format: logFormat,
//   transports,
//   exitOnError: false,
// });

// /**
//  * Log uncaught exceptions and unhandled rejections
//  */
// process.on('uncaughtException', (error) => {
//   logger.error('Uncaught exception', { error });
//   process.exit(1);
// });

// process.on('unhandledRejection', (reason, promise) => {
//   logger.error('Unhandled rejection', { reason, promise });
// });

// module.exports = logger;

const winston = require('winston');

// Define log format
const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

// Create logger instance
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: logFormat,
  defaultMeta: { service: 'rsvp-service' },
  transports: [
    // Console transport for all environments
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  ]
});

// Add file transports in production
if (process.env.NODE_ENV === 'production') {
  logger.add(
    new winston.transports.File({ 
      filename: 'logs/error.log', 
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5
    })
  );
  
  logger.add(
    new winston.transports.File({ 
      filename: 'logs/combined.log',
      maxsize: 5242880, // 5MB
      maxFiles: 5
    })
  );
}

module.exports = logger;