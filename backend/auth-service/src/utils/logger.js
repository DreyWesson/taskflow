/**
 * Centralized Logger
 * Provides consistent logging throughout the application
 */

const winston = require('winston');
const path = require('path');
const config = require('../config');

// Define log format
const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.json()
);

// Define console format (more readable for development)
const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.printf(({ timestamp, level, message, ...meta }) => {
    const metaStr = Object.keys(meta).length 
      ? `\n${JSON.stringify(meta, null, 2)}`
      : '';
    return `${timestamp} ${level}: ${message}${metaStr}`;
  })
);

// Create transports array
const transports = [];

// Always add console transport in development
if (config.logging.enableConsole || config.server.isDevelopment) {
  transports.push(
    new winston.transports.Console({
      level: config.server.isDevelopment ? 'debug' : config.logging.level,
      format: consoleFormat
    })
  );
}

// Add file transport in production or if specifically enabled
if (config.server.isProduction || config.logging.enableFile) {
  // Ensure log directory exists
  const logDir = path.resolve(process.cwd(), config.logging.directory);
  
  // Add file transport
  transports.push(
    new winston.transports.File({
      filename: path.join(logDir, config.logging.fileName),
      level: config.logging.level,
      format: logFormat,
      maxsize: config.logging.maxSize,
      maxFiles: config.logging.maxFiles
    })
  );
  
  // Add error file transport
  transports.push(
    new winston.transports.File({
      filename: path.join(logDir, 'error.log'),
      level: 'error',
      format: logFormat,
      maxsize: config.logging.maxSize,
      maxFiles: config.logging.maxFiles
    })
  );
}

// Create the logger
const logger = winston.createLogger({
  level: config.logging.level,
  format: logFormat,
  defaultMeta: { service: 'auth-service' },
  transports,
  exitOnError: false
});

// Add request context if provided
logger.addRequestContext = (req) => {
  if (!req) return logger;
  
  return logger.child({
    requestId: req.id,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userId: req.user?.id
  });
};

module.exports = logger;