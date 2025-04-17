/**
 * Configuration manager for the authentication service
 * Loads environment variables and provides configuration settings
 * for all service components.
 */

const dotenv = require('dotenv');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file
const result = dotenv.config();
if (result.error && process.env.NODE_ENV !== 'production') {
  console.warn('Warning: .env file not found or cannot be read. Using defaults.');
}

/**
 * Generate secure random string for development
 * @param {number} length - Length of the string to generate
 * @returns {string} - Random string
 */
const generateSecureRandomString = (length = 32) => {
  return crypto.randomBytes(length).toString('hex');
};

// Development secrets that are generated if not provided
const DEV_JWT_SECRET = generateSecureRandomString();
const DEV_REFRESH_SECRET = generateSecureRandomString();
const DEV_COOKIE_SECRET = generateSecureRandomString();
const DEV_CSRF_SECRET = generateSecureRandomString();

// Configuration object
const config = {
  // Server configuration
  server: {
    port: parseInt(process.env.PORT, 10) || 3000,
    env: process.env.NODE_ENV || 'development',
    isProduction: process.env.NODE_ENV === 'production',
    isDevelopment: process.env.NODE_ENV === 'development' || !process.env.NODE_ENV,
    isTesting: process.env.NODE_ENV === 'test',
    apiBaseUrl: process.env.API_BASE_URL || '/api/v1',
    corsOrigins: process.env.CORS_ORIGINS 
      ? process.env.CORS_ORIGINS.split(',') 
      : ['http://localhost:3000']
  },

  // Database configuration - PostgreSQL
  postgres: {
    host: process.env.POSTGRES_HOST || 'localhost',
    port: parseInt(process.env.POSTGRES_PORT, 10) || 5432,
    database: process.env.POSTGRES_DB || 'auth_service',
    user: process.env.POSTGRES_USER || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'postgres',
    ssl: process.env.POSTGRES_SSL === 'true',
    maxPoolSize: parseInt(process.env.POSTGRES_POOL_SIZE, 10) || 10,
    connectionTimeoutMs: parseInt(process.env.POSTGRES_TIMEOUT_MS, 10) || 30000,
    idleTimeoutMs: parseInt(process.env.POSTGRES_IDLE_TIMEOUT_MS, 10) || 10000,
    connectionString: process.env.POSTGRES_URL || null
  },

  // Redis configuration
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
    password: process.env.REDIS_PASSWORD || '',
    db: parseInt(process.env.REDIS_DB, 10) || 0,
    keyPrefix: process.env.REDIS_KEY_PREFIX || 'auth:',
    connectionString: process.env.REDIS_URL || null,
    ttl: {
      session: parseInt(process.env.REDIS_SESSION_TTL, 10) || 86400, // 24 hours in seconds
      rateLimit: parseInt(process.env.REDIS_RATE_LIMIT_TTL, 10) || 60, // 1 minute in seconds
      cache: parseInt(process.env.REDIS_CACHE_TTL, 10) || 3600 // 1 hour in seconds
    }
  },

  // JWT settings
  jwt: {
    accessTokenSecret: process.env.JWT_ACCESS_SECRET || DEV_JWT_SECRET,
    refreshTokenSecret: process.env.JWT_REFRESH_SECRET || DEV_REFRESH_SECRET,
    accessTokenExpiry: process.env.JWT_ACCESS_EXPIRY || '15m', // 15 minutes
    refreshTokenExpiry: process.env.JWT_REFRESH_EXPIRY || '7d', // 7 days
    issuer: process.env.JWT_ISSUER || 'auth-service',
    audience: process.env.JWT_AUDIENCE || 'app-client',
    algorithm: process.env.JWT_ALGORITHM || 'HS256',
    includePermissions: process.env.JWT_INCLUDE_PERMISSIONS === 'true' || true,
    includeRoles: process.env.JWT_INCLUDE_ROLES === 'true' || true
  },

  // Cookie settings
  cookies: {
    secret: process.env.COOKIE_SECRET || DEV_COOKIE_SECRET,
    httpOnly: process.env.COOKIE_HTTP_ONLY === 'false' ? false : true,
    secure: process.env.COOKIE_SECURE === 'true' || false,
    sameSite: process.env.COOKIE_SAME_SITE || 'lax',
    domain: process.env.COOKIE_DOMAIN || '',
    accessTokenName: process.env.COOKIE_ACCESS_TOKEN_NAME || 'accessToken',
    refreshTokenName: process.env.COOKIE_REFRESH_TOKEN_NAME || 'refreshToken',
    maxAge: parseInt(process.env.COOKIE_MAX_AGE, 10) || 604800000 // 7 days in milliseconds
  },

  // Password policy
  password: {
    minLength: parseInt(process.env.PASSWORD_MIN_LENGTH, 10) || 8,
    requireLowercase: process.env.PASSWORD_REQUIRE_LOWERCASE === 'false' ? false : true,
    requireUppercase: process.env.PASSWORD_REQUIRE_UPPERCASE === 'false' ? false : true,
    requireNumbers: process.env.PASSWORD_REQUIRE_NUMBERS === 'false' ? false : true,
    requireSymbols: process.env.PASSWORD_REQUIRE_SYMBOLS === 'false' ? false : true,
    maxHistory: parseInt(process.env.PASSWORD_MAX_HISTORY, 10) || 5,
    saltRounds: parseInt(process.env.PASSWORD_SALT_ROUNDS, 10) || 10
  },

  // Security settings
  security: {
    // CSRF Protection
    csrf: {
      enabled: process.env.CSRF_ENABLED === 'false' ? false : true,
      secret: process.env.CSRF_SECRET || DEV_CSRF_SECRET,
      cookieName: process.env.CSRF_COOKIE_NAME || 'csrf',
      headerName: process.env.CSRF_HEADER_NAME || 'X-CSRF-Token'
    },
    
    // Content Security Policy
    csp: {
      enabled: process.env.CSP_ENABLED === 'false' ? false : true,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"]
      }
    },
    
    // Rate limiting
    rateLimit: {
      enabled: process.env.RATE_LIMIT_ENABLED === 'false' ? false : true,
      standardWindow: parseInt(process.env.RATE_LIMIT_STANDARD_WINDOW, 10) || 60 * 1000, // 1 minute
      standardMax: parseInt(process.env.RATE_LIMIT_STANDARD_MAX, 10) || 60, // 60 requests per minute
      loginWindow: parseInt(process.env.RATE_LIMIT_LOGIN_WINDOW, 10) || 15 * 60 * 1000, // 15 minutes
      loginMax: parseInt(process.env.RATE_LIMIT_LOGIN_MAX, 10) || 5, // 5 login attempts per 15 minutes
      signupWindow: parseInt(process.env.RATE_LIMIT_SIGNUP_WINDOW, 10) || 60 * 60 * 1000, // 1 hour
      signupMax: parseInt(process.env.RATE_LIMIT_SIGNUP_MAX, 10) || 3 // 3 signups per hour from same IP
    },
    
    // Account lockout
    accountLockout: {
      enabled: process.env.ACCOUNT_LOCKOUT_ENABLED === 'false' ? false : true,
      maxAttempts: parseInt(process.env.ACCOUNT_LOCKOUT_MAX_ATTEMPTS, 10) || 5,
      duration: parseInt(process.env.ACCOUNT_LOCKOUT_DURATION, 10) || 15 * 60, // 15 minutes in seconds
      incrementalLockout: process.env.ACCOUNT_LOCKOUT_INCREMENTAL === 'true' || false
    },
    
    // MFA (Multi-Factor Authentication)
    mfa: {
      enabled: process.env.MFA_ENABLED === 'true' || false,
      totpWindowPast: parseInt(process.env.MFA_TOTP_WINDOW_PAST, 10) || 1,
      totpWindowFuture: parseInt(process.env.MFA_TOTP_WINDOW_FUTURE, 10) || 1,
      totpEncoding: process.env.MFA_TOTP_ENCODING || 'base32',
      issuer: process.env.MFA_ISSUER || 'AuthService'
    }
  },

  // Email service
  email: {
    enabled: process.env.EMAIL_ENABLED === 'true' || false,
    from: process.env.EMAIL_FROM || 'noreply@auth-service.com',
    provider: process.env.EMAIL_PROVIDER || 'smtp', // smtp, ses, sendgrid, etc.
    smtp: {
      host: process.env.EMAIL_SMTP_HOST || 'smtp.example.com',
      port: parseInt(process.env.EMAIL_SMTP_PORT, 10) || 587,
      secure: process.env.EMAIL_SMTP_SECURE === 'true' || false,
      auth: {
        user: process.env.EMAIL_SMTP_USER || '',
        pass: process.env.EMAIL_SMTP_PASS || ''
      }
    },
    templatesDir: process.env.EMAIL_TEMPLATES_DIR || path.join(process.cwd(), 'templates'),
    verificationTokenExpiry: parseInt(process.env.EMAIL_VERIFICATION_EXPIRY, 10) || 24 * 60 * 60, // 24 hours in seconds
    resetPasswordTokenExpiry: parseInt(process.env.RESET_PASSWORD_EXPIRY, 10) || 1 * 60 * 60 // 1 hour in seconds
  },
  
  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'json',
    fileName: process.env.LOG_FILE_NAME || 'auth-service.log',
    directory: process.env.LOG_DIRECTORY || 'logs',
    maxSize: process.env.LOG_MAX_SIZE || '10m',
    maxFiles: parseInt(process.env.LOG_MAX_FILES, 10) || 5,
    enableConsole: process.env.LOG_CONSOLE !== 'false'
  }
};

/**
 * Validates the configuration for production environment
 * @throws {Error} If any critical configuration is missing in production
 */
const validateConfig = () => {
  if (!config.server.isProduction) {
    return; // Only validate in production
  }

  const criticalConfigs = [
    { key: 'jwt.accessTokenSecret', defaultValue: DEV_JWT_SECRET },
    { key: 'jwt.refreshTokenSecret', defaultValue: DEV_REFRESH_SECRET },
    { key: 'cookies.secret', defaultValue: DEV_COOKIE_SECRET },
    { key: 'security.csrf.secret', defaultValue: DEV_CSRF_SECRET },
    { key: 'postgres.password', defaultValue: 'postgres' }
  ];

  const missingConfigs = criticalConfigs
    .filter(({ key, defaultValue }) => {
      const keyParts = key.split('.');
      let configValue = config;
      
      // Navigate to the nested property
      for (const part of keyParts) {
        configValue = configValue[part];
      }
      
      return configValue === defaultValue;
    })
    .map(({ key }) => key);

  if (missingConfigs.length > 0) {
    throw new Error(
      `Critical configuration missing in production: ${missingConfigs.join(', ')}. ` +
      'These should be set in environment variables and not use default values in production.'
    );
  }
  
  // Validate security settings for production
  if (!config.cookies.secure) {
    console.warn('Warning: Cookies are not set to secure in production.');
  }
  
  if (!config.security.csrf.enabled) {
    console.warn('Warning: CSRF protection is disabled in production.');
  }
  
  if (!config.security.csp.enabled) {
    console.warn('Warning: Content Security Policy is disabled in production.');
  }
};

// Export the configuration
module.exports = {
  ...config,
  validateConfig
};