// src/middlewares/security/redisRateLimiter.js
const redisClient = require('../../db/redis');
const config = require('../../config');

/**
 * Create a Redis-backed rate limiter
 * @param {Object} options - Rate limiter options
 * @returns {Function} Express middleware
 */
const createRedisRateLimiter = (options = {}) => {
  const defaultOptions = {
    windowMs: config.RATE_LIMIT_WINDOW_MS, // Default window from config
    max: config.RATE_LIMIT_MAX_REQUESTS, // Default max requests from config
    prefix: 'rl:', // Redis key prefix
    message: 'Too many requests, please try again later',
    skipSuccessfulRequests: false,
    keyGenerator: (req) => {
      // Use IP + user ID if authenticated
      const userId = req.user ? req.user.id : 'anonymous';
      return `${req.ip}-${userId}`;
    }
  };
  
  // Merge provided options with defaults
  const limiterOptions = { ...defaultOptions, ...options };
  
  return async (req, res, next) => {
    // Check if Redis is available
    if (!redisClient || !await redisClient.isAvailable()) {
      // Skip rate limiting if Redis is not available
      return next();
    }
    
    try {
      // Generate key for this request
      const key = `${limiterOptions.prefix}${limiterOptions.keyGenerator(req)}`;
      
      // Get current count and time
      const data = await redisClient.getAndParse(key) || { count: 0, resetTime: Date.now() + limiterOptions.windowMs };
      
      // Check if the window has expired
      const now = Date.now();
      if (now > data.resetTime) {
        data.count = 0;
        data.resetTime = now + limiterOptions.windowMs;
      }
      
      // Check if request limit is reached
      if (data.count >= limiterOptions.max) {
        // Calculate retry after in seconds
        const retryAfter = Math.ceil((data.resetTime - now) / 1000);
        
        // Set headers
        res.set('Retry-After', retryAfter);
        res.set('X-RateLimit-Limit', limiterOptions.max);
        res.set('X-RateLimit-Remaining', 0);
        res.set('X-RateLimit-Reset', Math.ceil(data.resetTime / 1000));
        
        // Return error response
        return res.status(429).json({
          success: false,
          error: {
            statusCode: 429,
            message: limiterOptions.message,
            errorCode: 'RATE_LIMIT_EXCEEDED',
            retryAfter
          }
        });
      }
      
      // Increment counter
      data.count++;
      
      // Save to Redis
      const ttl = Math.ceil((data.resetTime - now) / 1000);
      await redisClient.setWithExpiry(key, data, ttl);
      
      // Set response headers
      res.set('X-RateLimit-Limit', limiterOptions.max);
      res.set('X-RateLimit-Remaining', Math.max(0, limiterOptions.max - data.count));
      res.set('X-RateLimit-Reset', Math.ceil(data.resetTime / 1000));
      
      // Handle successful requests if needed
      if (limiterOptions.skipSuccessfulRequests) {
        const originalSend = res.send;
        res.send = function(...args) {
          // Decrement counter for successful responses
          if (res.statusCode >= 200 && res.statusCode < 300) {
            data.count = Math.max(0, data.count - 1);
            redisClient.setWithExpiry(key, data, ttl).catch(err => {
              console.error('Error updating rate limit data:', err);
            });
          }
          return originalSend.apply(this, args);
        };
      }
      
      next();
    } catch (error) {
      console.error('Error in Redis rate limiter:', error);
      // Continue without rate limiting if there's an error
      next();
    }
  };
};

/**
 * Login rate limiter using Redis
 */
const redisLoginRateLimiter = createRedisRateLimiter({
  windowMs: config.RATE_LIMIT_LOGIN_WINDOW_MS, // 1 hour
  max: config.RATE_LIMIT_LOGIN_MAX_REQUESTS, // 10 attempts
  prefix: 'rl:login:',
  message: 'Too many login attempts, please try again later',
  keyGenerator: (req) => {
    // Use email (if provided) to prevent username enumeration
    const email = req.body?.email?.toLowerCase() || 'anonymous';
    // Include IP to prevent distributed attacks
    return `${req.ip}-${email}`;
  }
});

/**
 * Sensitive actions rate limiter using Redis
 */
const redisSensitiveRateLimiter = createRedisRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  prefix: 'rl:sensitive:',
  message: 'Too many attempts for sensitive operations, please try again later',
  skipSuccessfulRequests: true // Only count failed requests
});

/**
 * API rate limiter using Redis
 */
const redisApiRateLimiter = createRedisRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // 60 requests per minute
  prefix: 'rl:api:',
  message: 'Too many API requests, please try again later'
});

module.exports = {
  createRedisRateLimiter,
  redisLoginRateLimiter,
  redisSensitiveRateLimiter,
  redisApiRateLimiter
};