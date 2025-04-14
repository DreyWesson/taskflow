/**
 * Environment configuration module
 * Loads and validates environment variables
 */
require('dotenv').config();

/**
 * Environment variables with defaults
 */
const environment = {
  // Application
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
  API_PREFIX: process.env.API_PREFIX || '/api/v1',
  
  // Database
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: parseInt(process.env.DB_PORT || '5432', 10),
  DB_NAME: process.env.DB_NAME || 'rsvp_service',
  DB_USER: process.env.DB_USER || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD || 'postgres',
  DB_POOL_MIN: parseInt(process.env.DB_POOL_MIN || '0', 10),
  DB_POOL_MAX: parseInt(process.env.DB_POOL_MAX || '10', 10),
  DB_POOL_IDLE: parseInt(process.env.DB_POOL_IDLE || '10000', 10),
  
  // Logging
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
};

/**
 * Validates required environment variables
 * @throws {Error} If any required variable is missing
 */
function validateEnvironment() {
  const requiredVariables = [
    'DB_HOST',
    'DB_NAME',
    'DB_USER',
    'DB_PASSWORD',
  ];
  
  const missingVariables = requiredVariables.filter(
    (variable) => !environment[variable],
  );
  
  if (missingVariables.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVariables.join(', ')}`,
    );
  }
}

/**
 * Determines if the environment is production
 * @returns {boolean} True if environment is production
 */
function isProduction() {
  return environment.NODE_ENV === 'production';
}

/**
 * Determines if the environment is development
 * @returns {boolean} True if environment is development
 */
function isDevelopment() {
  return environment.NODE_ENV === 'development';
}

/**
 * Determines if the environment is test
 * @returns {boolean} True if environment is test
 */
function isTest() {
  return environment.NODE_ENV === 'test';
}

// Call validation on module load
validateEnvironment();

module.exports = {
  ...environment,
  validateEnvironment,
  isProduction,
  isDevelopment,
  isTest,
};
