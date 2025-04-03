// src/middlewares/security/rateLimitMiddleware.js
const rateLimit = require('express-rate-limit');
const RedisStore = require('rate-limit-redis');
const crypto = require('crypto');
const config = require('../../config');
const redisClient = require('../../db/redis');
const { ApiError } = require('../../utils/apiError');

/**
 * Create a hash of the user agent to reduce collisions in rate limiting keys
 * @param {string} userAgent - User agent string
 * @returns {string} Hash of the user agent
 */
const hashUserAgent = (userAgent) => {
  if (!userAgent) return '';
  return crypto.createHash('md5').update(userAgent).digest('hex').substring(0, 8);
};

/**
 * Create a rate limiter middleware with custom settings
 * @param {Object} options - Rate limiter options
 * @returns {Function} Express middleware
 */
const createRateLimiter = (options = {}) => {
  const defaultOptions = {
    windowMs: config.RATE_LIMIT_WINDOW_MS, // Default window from config
    max: config.RATE_LIMIT_MAX_REQUESTS, // Default max requests from config
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: 'Too many requests, please try again later',
    skipSuccessfulRequests: false, // Count all requests, not just successful ones
    keyGenerator: (req) => {
      // Use IP + user ID if authenticated to prevent shared IP abuse
      // This way a user with multiple IPs still gets rate limited
      const userId = req.user ? req.user.id : 'anonymous';
      // Add a portion of the user agent to help prevent distributed attacks
      const userAgentHash = hashUserAgent(req.headers['user-agent']);
      return `ratelimit:${req.ip}:${userId}:${userAgentHash}`;
    },
    handler: (req, res, next, options) => {
      return res.status(429).json({
        success: false,
        error: {
          statusCode: 429,
          message: options.message,
          errorCode: 'RATE_LIMIT_EXCEEDED',
          retryAfter: Math.ceil(options.windowMs / 1000)
        }
      });
    }
  };

  // Override defaults with provided options
  const limiterOptions = { ...defaultOptions, ...options };

  // Use Redis store if Redis is enabled
  if (config.REDIS_ENABLED && redisClient.isReady) {
    limiterOptions.store = new RedisStore({
      // Use our Redis client instance
      sendCommand: (...args) => redisClient.sendCommand(args),
      prefix: 'rl:', // Prefix for Redis keys
    });
  }

  return rateLimit(limiterOptions);
};

/**
 * Rate limiter for login attempts
 */
const loginRateLimiter = createRateLimiter({
  windowMs: config.RATE_LIMIT_LOGIN_WINDOW_MS, // 1 hour window by default
  max: config.RATE_LIMIT_LOGIN_MAX_REQUESTS, // 10 attempts by default
  message: 'Too many login attempts, please try again later',
  keyGenerator: (req) => {
    // Use email (if provided) to prevent username enumeration attacks
    // This way an attacker can't determine valid emails by hitting rate limits
    const email = req.body?.email?.toLowerCase() || 'anonymous';
    // Hash the email to protect privacy
    const emailHash = crypto.createHash('sha256').update(email).digest('hex').substring(0, 16);
    // Still include IP to prevent distributed attacks
    const userAgentHash = hashUserAgent(req.headers['user-agent']);
    return `ratelimit:login:${req.ip}:${emailHash}:${userAgentHash}`;
  }
});

/**
 * Rate limiter for sensitive endpoints
 */
const sensitiveRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: 'Too many attempts, please try again later',
  skipSuccessfulRequests: true, // Only count failed requests
  keyGenerator: (req) => {
    const userId = req.user ? req.user.id : 'anonymous';
    const path = req.originalUrl.split('?')[0].replace(/\//g, ':');
    const userAgentHash = hashUserAgent(req.headers['user-agent']);
    return `ratelimit:sensitive:${req.ip}:${userId}:${path}:${userAgentHash}`;
  }
});

/**
 * Rate limiter for API endpoints
 */
const apiRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // 60 requests per minute
  message: 'Too many API requests, please try again later'
});

/**
 * Redis-backed progressive rate limiter for failed authentication attempts
 * This adds progressive delays to discourage brute-force attacks
 */
const redisProgressiveRateLimiter = async (req, res, next) => {
  if (!config.REDIS_ENABLED || !redisClient.isReady) {
    // Fall back to in-memory implementation if Redis is not available
    return progressiveRateLimiter()(req, res, next);
  }

  const userId = req.user ? req.user.id : 'anonymous';
  const email = req.body?.email?.toLowerCase() || 'anonymous';
  const emailHash = crypto.createHash('sha256').update(email).digest('hex').substring(0, 16);
  const key = `ratelimit:prog:${req.ip}:${userId}:${emailHash}`;

  try {
    // Get current failure count from Redis
    const failureData = await redisClient.getAndParse(key) || { count: 0, timestamp: Date.now() };
    
    // Check response status for failures (this is a bit tricky in Express as middleware runs before response)
    // We'll hook into the response to detect failures
    const originalSend = res.send;
    res.send = function(body) {
      // Check if this is an error response
      if (res.statusCode >= 400) {
        // Increment failure count and update Redis
        failureData.count++;
        failureData.timestamp = Date.now();
        redisClient.setWithExpiry(key, failureData, 24 * 60 * 60); // 24 hour TTL
      } else if (res.statusCode >= 200 && res.statusCode < 300) {
        // Reset failures on successful requests
        redisClient.del(key);
      }
      
      // Call the original send method
      originalSend.apply(this, arguments);
    };
    
    // Calculate delay based on failure count
    // 0s for first failure, then 1s, 4s, 9s, 16s...
    const delay = failureData.count === 0 ? 0 : Math.pow(failureData.count, 2) * 1000;
    
    if (delay > 0) {
      res.set('Retry-After', Math.ceil(delay / 1000));
      
      // For significant delays, send 429 Too Many Requests instead of waiting
      if (delay > 10000) { // 10 seconds
        return res.status(429).json({
          success: false,
          error: {
            statusCode: 429,
            message: 'Too many failed attempts, please try again later',
            errorCode: 'PROGRESSIVE_RATE_LIMIT_EXCEEDED',
            retryAfter: Math.ceil(delay / 1000)
          }
        });
      }
      
      // For smaller delays, simply wait before proceeding
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    
    next();
  } catch (error) {
    console.error('Progressive rate limiter error:', error);
    // Don't block the request if there's an error with rate limiting
    next();
  }
};

/**
 * In-memory progressive rate limiter for failed authentication attempts
 * Fallback when Redis is not available
 */
const progressiveRateLimiter = () => {
  // Store failure counts
  const failureCountStore = new Map();
  
  // Clean up old entries periodically
  setInterval(() => {
    const now = Date.now();
    for (const [key, value] of failureCountStore.entries()) {
      if (now - value.timestamp > 24 * 60 * 60 * 1000) { // 24 hours
        failureCountStore.delete(key);
      }
    }
  }, 60 * 60 * 1000); // Run cleanup every hour
  
  return (req, res, next) => {
    const userId = req.user ? req.user.id : 'anonymous';
    const email = req.body?.email?.toLowerCase() || 'anonymous';
    const emailHash = crypto.createHash('sha256').update(email).digest('hex').substring(0, 16);
    const key = `${req.ip}:${userId}:${emailHash}`;
    
    const failureData = failureCountStore.get(key) || { count: 0, timestamp: Date.now() };
    
    // Hook into response to detect failures
    const originalSend = res.send;
    res.send = function(body) {
      // Check if this is an error response
      if (res.statusCode >= 400) {
        // Increment failure count
        failureData.count++;
        failureData.timestamp = Date.now();
        failureCountStore.set(key, failureData);
      } else if (res.statusCode >= 200 && res.statusCode < 300) {
        // Reset failures on successful requests
        failureCountStore.delete(key);
      }
      
      // Call the original send method
      originalSend.apply(this, arguments);
    };
    
    // Calculate delay based on failure count
    // 0s for first failure, then 1s, 4s, 9s, 16s...
    const delay = failureData.count === 0 ? 0 : Math.pow(failureData.count, 2) * 1000;
    
    if (delay > 0) {
      res.set('Retry-After', Math.ceil(delay / 1000));
      
      // For significant delays, send 429 Too Many Requests instead of waiting
      if (delay > 10000) { // 10 seconds
        return res.status(429).json({
          success: false,
          error: {
            statusCode: 429,
            message: 'Too many failed attempts, please try again later',
            errorCode: 'PROGRESSIVE_RATE_LIMIT_EXCEEDED',
            retryAfter: Math.ceil(delay / 1000)
          }
        });
      }
      
      setTimeout(next, delay);
    } else {
      next();
    }
  };
};

/**
 * IP blocking middleware with Redis support for known malicious IPs
 */
const blockMaliciousIps = async (req, res, next) => {
  const ip = req.ip;
  
  // Try Redis first for dynamic block lists
  if (config.REDIS_ENABLED && redisClient.isReady) {
    try {
      const blocked = await redisClient.get(`blocked:ip:${ip}`);
      if (blocked) {
        const reason = await redisClient.get(`blocked:ip:${ip}:reason`) || 'IP is blocked';
        return res.status(403).json({
          success: false,
          error: {
            statusCode: 403,
            message: 'Access denied',
            reason: reason,
            errorCode: 'IP_BLOCKED'
          }
        });
      }
    } catch (error) {
      console.error('Error checking IP block list:', error);
      // Continue to static check if Redis fails
    }
  }
  
  // Check static configuration
  const blockedIps = config.BLOCKED_IPS || [];
  
  if (blockedIps.includes(ip)) {
    return res.status(403).json({
      success: false,
      error: {
        statusCode: 403,
        message: 'Access denied',
        errorCode: 'IP_BLOCKED'
      }
    });
  }
  
  next();
};

/**
 * Helper to dynamically block an IP address
 * @param {string} ip - IP address to block
 * @param {string} reason - Reason for blocking
 * @param {number} durationSeconds - How long to block the IP for (in seconds)
 * @returns {Promise<boolean>} Success indicator
 */
const blockIp = async (ip, reason = 'Suspicious activity', durationSeconds = 3600) => {
  if (!config.REDIS_ENABLED || !redisClient.isReady) {
    console.warn('Redis is not available for IP blocking');
    return false;
  }
  
  try {
    // Add IP to blocked list with expiry
    await redisClient.setWithExpiry(`blocked:ip:${ip}`, '1', durationSeconds);
    
    // Store reason if provided
    if (reason) {
      await redisClient.setWithExpiry(`blocked:ip:${ip}:reason`, reason, durationSeconds);
    }
    
    return true;
  } catch (error) {
    console.error('Error blocking IP:', error);
    return false;
  }
};

/**
 * Helper to unblock an IP address
 * @param {string} ip - IP address to unblock
 * @returns {Promise<boolean>} Success indicator
 */
const unblockIp = async (ip) => {
  if (!config.REDIS_ENABLED || !redisClient.isReady) {
    console.warn('Redis is not available for IP unblocking');
    return false;
  }
  
  try {
    // Remove IP from blocked list
    await redisClient.del(`blocked:ip:${ip}`);
    await redisClient.del(`blocked:ip:${ip}:reason`);
    
    return true;
  } catch (error) {
    console.error('Error unblocking IP:', error);
    return false;
  }
};

/**
 * Factory function to create appropriate progressive rate limiter
 * @returns {Function} Middleware function
 */
const getProgressiveRateLimiter = () => {
  if (config.REDIS_ENABLED && redisClient.isReady) {
    return redisProgressiveRateLimiter;
  }
  return progressiveRateLimiter();
};

module.exports = {
  createRateLimiter,
  loginRateLimiter,
  sensitiveRateLimiter,
  apiRateLimiter,
  progressiveRateLimiter,
  redisProgressiveRateLimiter,
  getProgressiveRateLimiter,
  blockMaliciousIps,
  blockIp,
  unblockIp
};