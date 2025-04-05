// config.js
require('dotenv').config();
const crypto = require('crypto');

const config = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 5000,
  
  // JWT Settings
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
  
  // Redis Settings
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  QR_CODE_EXPIRY: parseInt(process.env.QR_CODE_EXPIRY || 86400), // Default 24 hours in seconds
  
  // Security Settings
  QR_SECRET_KEY: process.env.QR_SECRET_KEY,
  QR_ENCRYPTION_KEY: process.env.QR_ENCRYPTION_KEY || crypto.randomBytes(32).toString('hex'),
  
  // Logging
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  
  // API Gateway URL (for service-to-service communication)
  API_GATEWAY_URL: process.env.API_GATEWAY_URL || 'http://localhost:3000',
  
  // Other service endpoints
  EVENT_SERVICE_URL: process.env.EVENT_SERVICE_URL || 'http://localhost:5001',
  USER_SERVICE_URL: process.env.USER_SERVICE_URL || 'http://localhost:5002',
  
  // Cache settings
  CACHE_TTL: parseInt(process.env.CACHE_TTL || 300), // Default 5 minutes in seconds
};

// Validate required configuration
const requiredConfigs = ['JWT_SECRET', 'QR_SECRET_KEY'];
for (const configName of requiredConfigs) {
  if (!config[configName]) {
    console.error(`Missing required configuration: ${configName}`);
    process.exit(1);
  }
}

module.exports = config;