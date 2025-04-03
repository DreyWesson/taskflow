require('dotenv').config();
const crypto = require('crypto');

/**
 * Generate secure random string for development secrets
 * @param {number} length - Length of string to generate
 * @returns {string} Random string
 */
function generateSecureString(length = 32) {
  return crypto.randomBytes(length).toString('hex');
}

// Cache development secrets to keep them consistent between server restarts
let DEV_JWT_SECRET = null;
let DEV_COOKIE_SECRET = null;

if (process.env.NODE_ENV !== 'production') {
  try {
    const fs = require('fs');
    const path = require('path');
    const devSecretsPath = path.join(__dirname, '../.dev-secrets.json');
    
    if (fs.existsSync(devSecretsPath)) {
      const devSecrets = JSON.parse(fs.readFileSync(devSecretsPath, 'utf8'));
      DEV_JWT_SECRET = devSecrets.jwtSecret;
      DEV_COOKIE_SECRET = devSecrets.cookieSecret;
    } else {
      DEV_JWT_SECRET = generateSecureString();
      DEV_COOKIE_SECRET = generateSecureString();
      
      fs.writeFileSync(
        devSecretsPath,
        JSON.stringify({ 
          jwtSecret: DEV_JWT_SECRET, 
          cookieSecret: DEV_COOKIE_SECRET 
        }, null, 2)
      );
    }
  } catch (error) {
    console.warn('Could not save development secrets to file:', error);
    // Still generate random secrets even if we can't save them
    DEV_JWT_SECRET = generateSecureString();
    DEV_COOKIE_SECRET = generateSecureString();
  }
}

/**
 * Application configuration
 * Values are loaded from environment variables with secure defaults
 */
const config = {
  // Server config
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
  SHUTDOWN_TIMEOUT: parseInt(process.env.SHUTDOWN_TIMEOUT || '2000', 10), // Default 2 seconds for graceful shutdown
  
  // Frontend URLs
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
  VERIFY_EMAIL_URL: process.env.VERIFY_EMAIL_URL || '/auth/verify-email',
  RESET_PASSWORD_URL: process.env.RESET_PASSWORD_URL || '/auth/reset-password',
  
  // Database config
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: parseInt(process.env.DB_PORT || '5432', 10),
  DB_NAME: process.env.DB_NAME || 'auth_db',
  DB_USER: process.env.DB_USER || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_POOL_MIN: parseInt(process.env.DB_POOL_MIN || '2', 10),
  DB_POOL_MAX: parseInt(process.env.DB_POOL_MAX || '10', 10),
  DB_IDLE_TIMEOUT: parseInt(process.env.DB_IDLE_TIMEOUT || '30000', 10),
  DB_RETRY_ATTEMPTS: parseInt(process.env.DB_RETRY_ATTEMPTS || '5', 10),
  DB_RETRY_DELAY: parseInt(process.env.DB_RETRY_DELAY || '1000', 10),
  
  // Redis config
  REDIS_ENABLED: process.env.REDIS_ENABLED !== 'false',
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  REDIS_MAX_RETRIES: parseInt(process.env.REDIS_MAX_RETRIES || '10', 10),
  REDIS_RETRY_DELAY: parseInt(process.env.REDIS_RETRY_DELAY || '1000', 10),
  REDIS_TIMEOUT: parseInt(process.env.REDIS_TIMEOUT || '5000', 10),
  
  // JWT config
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || DEV_JWT_SECRET,
  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  
  // Refresh token config
  REFRESH_TOKEN_EXPIRES_DAYS: parseInt(process.env.REFRESH_TOKEN_EXPIRES_DAYS || '30', 10),
  
  // Cookie config
  COOKIE_SECRET: process.env.COOKIE_SECRET || DEV_COOKIE_SECRET,
  COOKIE_SECURE: process.env.NODE_ENV === 'production' ? true : (process.env.COOKIE_SECURE === 'true'),
  COOKIE_SAME_SITE: process.env.NODE_ENV === 'production' ? 'strict' : (process.env.COOKIE_SAME_SITE || 'lax'),
  COOKIE_DOMAIN: process.env.COOKIE_DOMAIN || '',
  COOKIE_MAX_AGE: 30 * 24 * 60 * 60 * 1000, // 30 days in milliseconds
  
  // Password policy
  PASSWORD_MIN_LENGTH: parseInt(process.env.PASSWORD_MIN_LENGTH || '8', 10),
  PASSWORD_REQUIRE_UPPERCASE: process.env.PASSWORD_REQUIRE_UPPERCASE !== 'false',
  PASSWORD_REQUIRE_LOWERCASE: process.env.PASSWORD_REQUIRE_LOWERCASE !== 'false',
  PASSWORD_REQUIRE_NUMBER: process.env.PASSWORD_REQUIRE_NUMBER !== 'false',
  PASSWORD_REQUIRE_SYMBOL: process.env.PASSWORD_REQUIRE_SYMBOL !== 'false',
  PASSWORD_HISTORY_COUNT: parseInt(process.env.PASSWORD_HISTORY_COUNT || '5', 10),
  
  // Account security
  MAX_LOGIN_ATTEMPTS: parseInt(process.env.MAX_LOGIN_ATTEMPTS || '5', 10),
  LOGIN_LOCKOUT_MINUTES: parseInt(process.env.LOGIN_LOCKOUT_MINUTES || '30', 10),
  MFA_BACKUP_CODES_COUNT: parseInt(process.env.MFA_BACKUP_CODES_COUNT || '8', 10),
  
  // Email verification
  EMAIL_VERIFICATION_REQUIRED: process.env.EMAIL_VERIFICATION_REQUIRED !== 'false',
  
  // MFA config
  MFA_ISSUER: process.env.MFA_ISSUER || 'YourAppName',
  
  // Email service config
  EMAIL_FROM: process.env.EMAIL_FROM || 'noreply@example.com',
  EMAIL_SERVICE: process.env.EMAIL_SERVICE || 'smtp',
  EMAIL_HOST: process.env.EMAIL_HOST || 'smtp.example.com',
  EMAIL_PORT: parseInt(process.env.EMAIL_PORT || '587', 10),
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
  EMAIL_SECURE: process.env.EMAIL_SECURE === 'true' || process.env.EMAIL_PORT === '465',
  EMAIL_REQUIRE_TLS: process.env.EMAIL_REQUIRE_TLS !== 'false',
  
  // Social auth config
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  FACEBOOK_APP_ID: process.env.FACEBOOK_APP_ID,
  FACEBOOK_APP_SECRET: process.env.FACEBOOK_APP_SECRET,
  
  // Logging config
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  LOG_FORMAT: process.env.LOG_FORMAT || (process.env.NODE_ENV === 'development' ? 'dev' : 'combined'),
  
  // Security config
  CORS_ORIGIN: process.env.CORS_ORIGIN || (process.env.NODE_ENV === 'production' ? false : 'http://localhost:3000'),
  TRUSTED_PROXIES: (process.env.TRUSTED_PROXIES || '127.0.0.1,::1').split(','),
  RATE_LIMIT_WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes
  RATE_LIMIT_MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
  RATE_LIMIT_LOGIN_WINDOW_MS: parseInt(process.env.RATE_LIMIT_LOGIN_WINDOW_MS || '3600000', 10), // 1 hour
  RATE_LIMIT_LOGIN_MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_LOGIN_MAX_REQUESTS || '10', 10),
  
  // CSRF Protection
  CSRF_COOKIE_NAME: process.env.CSRF_COOKIE_NAME || 'csrf',
  
  // Health check and monitoring config
  HEALTH_CHECK_PATH: process.env.HEALTH_CHECK_PATH || '/health',
  READINESS_CHECK_PATH: process.env.READINESS_CHECK_PATH || '/ready',
  HEALTH_CHECK_TIMEOUT: parseInt(process.env.HEALTH_CHECK_TIMEOUT || '2000', 10),
  INCLUDE_SENSITIVE_INFO_IN_HEALTH_CHECKS: process.env.INCLUDE_SENSITIVE_INFO_IN_HEALTH_CHECKS === 'true',
  
  // Background tasks
  TOKEN_CLEANUP_INTERVAL_HOURS: parseInt(process.env.TOKEN_CLEANUP_INTERVAL_HOURS || '24', 10),
  
  // Check for critical secrets in production mode
  validateConfig() {
    if (this.NODE_ENV === 'production') {
      const criticalVars = [
        'JWT_ACCESS_SECRET',
        'COOKIE_SECRET',
        'DB_PASSWORD',
        'EMAIL_PASSWORD'
      ];
      
      const missingVars = criticalVars.filter(varName => !process.env[varName]);
      
      if (missingVars.length > 0) {
        console.error(`ERROR: The following critical environment variables are not set for production: ${missingVars.join(', ')}`);
        process.exit(1);
      }
      
      if (this.CORS_ORIGIN === '*') {
        console.warn('WARNING: CORS is set to allow all origins in production mode');
      }
      
      if (!this.COOKIE_SECURE) {
        console.warn('WARNING: Secure cookies are disabled in production mode');
      }
      
      if (this.TRUSTED_PROXIES.includes('*')) {
        console.warn('WARNING: All proxies are trusted in production mode, this is a security risk');
      }
    }
    
    // Validate Redis configuration
    if (this.REDIS_ENABLED && !this.REDIS_URL) {
      console.warn('WARNING: Redis is enabled but no URL is provided, defaulting to localhost');
    }
    
    // Validate database connection parameters
    if (!this.DB_HOST || !this.DB_NAME || !this.DB_USER) {
      console.error('ERROR: Required database configuration is missing');
      process.exit(1);
    }
    
    return true;
  },
  
  // Return a sanitized config object for the health check endpoint
  // to avoid exposing sensitive information
  getSanitizedConfig() {
    const sanitized = { ...this };
    
    // Remove sensitive information unless explicitly allowed
    if (!this.INCLUDE_SENSITIVE_INFO_IN_HEALTH_CHECKS) {
      delete sanitized.JWT_ACCESS_SECRET;
      delete sanitized.COOKIE_SECRET;
      delete sanitized.DB_PASSWORD;
      delete sanitized.EMAIL_PASSWORD;
      delete sanitized.GOOGLE_CLIENT_SECRET;
      delete sanitized.FACEBOOK_APP_SECRET;
      
      // Replace with indication that they are set
      if (process.env.JWT_ACCESS_SECRET) sanitized.JWT_ACCESS_SECRET = '[SET]';
      if (process.env.COOKIE_SECRET) sanitized.COOKIE_SECRET = '[SET]';
      if (process.env.DB_PASSWORD) sanitized.DB_PASSWORD = '[SET]';
      if (process.env.EMAIL_PASSWORD) sanitized.EMAIL_PASSWORD = '[SET]';
      if (process.env.GOOGLE_CLIENT_SECRET) sanitized.GOOGLE_CLIENT_SECRET = '[SET]';
      if (process.env.FACEBOOK_APP_SECRET) sanitized.FACEBOOK_APP_SECRET = '[SET]';
    }
    
    // Remove functions
    delete sanitized.validateConfig;
    delete sanitized.getSanitizedConfig;
    
    return sanitized;
  }
};

// Validate configuration
config.validateConfig();
module.exports = config;