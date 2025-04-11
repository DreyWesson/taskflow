// src/middleware/securityMiddleware.js
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const helmet = require('helmet');

// Rate limiting middleware
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many requests from this IP, please try again later'
  }
});

// XSS protection middleware
const xssProtection = xss();

// Export all security middleware
module.exports = {
  apiLimiter,
  xssProtection,
  helmet
};