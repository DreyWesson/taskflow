// const { ApplicationError } = require('../errors');
// const logger = require('../utils/logger');

// /**
//  * Global error handling middleware
//  * Catches all errors and sends appropriate response
//  */
// function errorHandler(err, req, res, next) {
//   // Log the error
//   logger.error({
//     message: err.message,
//     stack: err.stack,
//     path: req.path,
//     method: req.method
//   });

//   // If it's a known application error
//   if (err instanceof ApplicationError) {
//     const response = {
//       status: 'error',
//       message: err.message
//     };

//     // Add validation errors if available
//     if (err.errors) {
//       response.errors = err.errors;
//     }

//     return res.status(err.statusCode).json(response);
//   }

//   // Handle Sequelize validation errors
//   if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
//     const errors = err.errors.map(e => ({
//       field: e.path,
//       message: e.message
//     }));

//     return res.status(422).json({
//       status: 'error',
//       message: 'Validation failed',
//       errors
//     });
//   }

//   // Handle Joi validation errors that might have slipped through
//   if (err.name === 'ValidationError') {
//     const errors = err.details.map(detail => ({
//       field: detail.path.join('.'),
//       message: detail.message
//     }));

//     return res.status(422).json({
//       status: 'error',
//       message: 'Validation failed',
//       errors
//     });
//   }

//   // For development, send the stack trace
//   const isDev = process.env.NODE_ENV === 'development';
//   const response = {
//     status: 'error',
//     message: isDev ? err.message : 'Internal server error'
//   };

//   if (isDev) {
//     response.stack = err.stack;
//   }

//   // Default to 500 internal server error
//   res.status(500).json(response);
// }

// module.exports = errorHandler;

// src/middleware/errorHandler.js - Update the existing file
const { AppError, ConflictError, ValidationError } = require('../errors');
const logger = require('../utils/logger');
const { Sequelize } = require('sequelize');

function errorHandler(err, req, res, next) {
  // Log the error
  logger.error({
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    requestId: req.requestId, // We'll add this later
  });

  // Handle Sequelize-specific errors
  if (err instanceof Sequelize.ValidationError) {
    const errors = err.errors.map(e => ({
      field: e.path,
      message: e.message,
    }));
    
    return res.status(422).json({
      status: 'error',
      message: 'Validation failed',
      errors,
    });
  }
  
  if (err instanceof Sequelize.UniqueConstraintError) {
    const errors = err.errors.map(e => ({
      field: e.path,
      message: e.message,
    }));
    
    return res.status(409).json({
      status: 'error',
      message: 'Resource already exists',
      errors,
    });
  }
  
  if (err instanceof Sequelize.ForeignKeyConstraintError) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid reference to a related resource',
      error: err.message,
    });
  }
  
  if (err instanceof Sequelize.DatabaseError) {
    // Don't expose raw DB errors in production
    const isDev = process.env.NODE_ENV === 'development';
    
    return res.status(500).json({
      status: 'error',
      message: 'Database error occurred',
      error: isDev ? err.message : 'An internal database error occurred',
    });
  }

  // If it's a known application error
  if (err instanceof AppError) {
    const response = {
      status: 'error',
      message: err.message,
    };

    // Add validation errors if available
    if (err.errors) {
      response.errors = err.errors;
    }

    return res.status(err.statusCode).json(response);
  }

  // Default to 500 internal server error
  const isDev = process.env.NODE_ENV === 'development';
  
  const response = {
    status: 'error',
    message: isDev ? err.message : 'Internal server error',
  };

  if (isDev) {
    response.stack = err.stack;
  }

  res.status(500).json(response);
}

module.exports = errorHandler;