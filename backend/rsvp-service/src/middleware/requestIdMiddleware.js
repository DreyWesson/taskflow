// src/middleware/requestIdMiddleware.js
const { v4: uuidv4 } = require('uuid');

/**
 * Middleware to generate a unique request ID for each request
 */
function requestId(req, res, next) {
  // Get request ID from header or generate a new one
  const requestId = req.headers['x-request-id'] || uuidv4();
  
  // Set request ID on request object
  req.requestId = requestId;
  
  // Set request ID in response header
  res.setHeader('X-Request-Id', requestId);
  
  next();
}

module.exports = requestId;