// // middleware/errorMiddleware.js
// const { ApiError } = require('../utils/apiError');

// /**
//  * Global error handling middleware
//  */
// const errorHandler = (err, req, res, next) => {
//   // Log the error
//   req.logger.error(`Error: ${err.message}`);
//   if (err.stack) {
//     req.logger.error(`Stack: ${err.stack}`);
//   }
  
//   let statusCode = 500;
//   let message = 'Internal Server Error';
//   let errors = null;
  
//   // If it's our custom API error, use its details
//   if (err instanceof ApiError) {
//     statusCode = err.statusCode;
//     message = err.message;
//     errors = err.errors;
//   } else if (err.name === 'ValidationError') {
//     // Mongoose validation error
//     statusCode = 400;
//     message = 'Validation Error';
//     errors = Object.values(err.errors).map(e => e.message);
//   } else if (err.code === 11000) {
//     // MongoDB duplicate key error
//     statusCode = 409;
//     message = 'Duplicate key error';
//     const field = Object.keys(err.keyValue)[0];
//     errors = [`${field} already exists`];
//   } else if (err.name === 'JsonWebTokenError') {
//     // JWT error
//     statusCode = 401;
//     message = 'Invalid token';
//   } else if (err.name === 'TokenExpiredError') {
//     statusCode = 401;
//     message = 'Token expired';
//   }
  
//   // Send the error response
//   res.status(statusCode).json({
//     success: false,
//     message,
//     errors,
//     stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
//   });
// };

// module.exports = {
//   errorHandler
// };
const { ApiError } = require('../utils/apiError');
const { ValidationError, DatabaseError, UniqueConstraintError, ForeignKeyConstraintError } = require('sequelize');

/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  // Log the error
  req.logger.error(`Error: ${err.message}`);
  if (err.stack) {
    req.logger.error(`Stack: ${err.stack}`);
  }
  
  let statusCode = 500;
  let message = 'Internal Server Error';
  let errors = null;
  
  // If it's our custom API error, use its details
  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  } else if (err.name === 'ValidationError') {
    // Mongoose validation error
    statusCode = 400;
    message = 'Validation Error';
    errors = Object.values(err.errors).map(e => e.message);
  } else if (err.code === 11000) {
    // MongoDB duplicate key error
    statusCode = 409;
    message = 'Duplicate key error';
    const field = Object.keys(err.keyValue)[0];
    errors = [`${field} already exists`];
  } else if (err.name === 'JsonWebTokenError') {
    // JWT error
    statusCode = 401;
    message = 'Invalid token';
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
  } 
  // Handle Sequelize specific errors
  else if (err instanceof ValidationError) {
    // Sequelize validation error
    statusCode = 400;
    message = 'Validation Error';
    errors = err.errors.map(e => ({
      field: e.path,
      message: e.message
    }));
  } else if (err instanceof UniqueConstraintError) {
    // Sequelize unique constraint error
    statusCode = 409;
    message = 'Duplicate entry error';
    errors = err.errors.map(e => ({
      field: e.path,
      message: `${e.path} already exists`
    }));
  } else if (err instanceof ForeignKeyConstraintError) {
    // Sequelize foreign key constraint error
    statusCode = 400;
    message = 'Reference Error';
    errors = [`Referenced ${err.table} record does not exist`];
  } else if (err instanceof DatabaseError) {
    // General Sequelize database error
    statusCode = 500;
    message = 'Database Error';
    errors = [err.message];
    
    // Check for specific PostgreSQL error codes
    if (err.parent && err.parent.code) {
      switch (err.parent.code) {
        // Connection issues
        case 'ECONNREFUSED':
        case '08006': // connection_failure
        case '57P01': // admin_shutdown
          statusCode = 503;
          message = 'Database unavailable';
          break;
        // Data issues
        case '23505': // unique_violation
          statusCode = 409;
          message = 'Duplicate entry';
          break;
        case '23503': // foreign_key_violation
          statusCode = 400;
          message = 'Referenced record does not exist';
          break;
        // Permission issues
        case '42501': // insufficient_privilege
          statusCode = 403;
          message = 'Insufficient database privileges';
          break;
      }
    }
  }
  
  // Send the error response
  res.status(statusCode).json({
    success: false,
    message,
    errors,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = {
  errorHandler
};