/**
 * Rate Limiting Middleware
 * Protects against brute force attacks and abuse
 */

const { ApiError } = require("../../utils/apiError");
const config = require("../../config");
const { getStore, getKeyGenerator } = require("./rateLimitHelpers");

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Create a rate limiter middleware
 * @param {Object} options - Rate limiter options
 * @param {number} options.windowMs - Time window in milliseconds
 * @param {number} options.max - Maximum number of requests allowed per window
 * @param {string|Function} [options.keyGenerator='ip'] - Key generator type or function
 * @param {boolean} [options.skipSuccessfulRequests=false] - Skip counting successful requests
 * @param {Function} [options.handler] - Custom rate limit exceeded handler
 * @param {string} [options.message='Too many requests'] - Rate limit exceeded message
 * @returns {Function} Express middleware
 */
const createRateLimiter = (options) => {
  // Default options
  const opts = {
    windowMs: 60 * 1000, // 1 minute
    max: 60, // 60 requests per minute
    keyGenerator: "ip",
    skipSuccessfulRequests: false,
    message: "Too many requests",
    ...options,
  };

  // Get store and key generator
  const store = getStore();
  const generateKey = getKeyGenerator(opts.keyGenerator);

  // Return middleware function
  return async (req, res, next) => {
    // Skip rate limiting if disabled in config
    if (!config.security.rateLimit.enabled) {
      return next();
    }

    try {
      // Generate key for this request
      const key = generateKey(req);

      // Check rate limit
      const { current, resetTime } = await store.increment(key, opts.windowMs);

      // Set rate limit headers
      res.setHeader("X-RateLimit-Limit", opts.max);
      res.setHeader("X-RateLimit-Remaining", Math.max(0, opts.max - current));
      res.setHeader("X-RateLimit-Reset", Math.ceil(resetTime / 1000));

      // If limit not exceeded, continue
      if (current <= opts.max) {
        // Decrement counter on successful responses if needed
        if (opts.skipSuccessfulRequests) {
          const originalEnd = res.end;
          res.end = function (...args) {
            // Only decrement for successful responses (2xx)
            if (res.statusCode >= 200 && res.statusCode < 300) {
              store
                .decrement(key)
                .catch((err) =>
                  logger.error("Error decrementing rate limit counter:", err)
                );
            }
            return originalEnd.apply(this, args);
          };
        }

        return next();
      }

      // Limit exceeded
      logger.warn(`Rate limit exceeded for ${key}`);

      // Use custom handler if provided
      if (typeof opts.handler === "function") {
        return opts.handler(req, res, next);
      }

      // Default handling
      throw ApiError.rateLimit(opts.message, {
        retryAfter: Math.ceil((resetTime - Date.now()) / 1000),
      });
    } catch (error) {
      // Pass ApiErrors to the next middleware
      if (error instanceof ApiError) {
        return next(error);
      }

      // Log unexpected errors but don't block the request
      logger.error("Rate limit middleware error:", error);
      next();
    }
  };
};

/**
 * Factory function that creates different rate limiting strategies
 * @type {Object} Rate limiter factory
 */
const rateLimiter = {
  /**
   * Standard API rate limiter
   * @returns {Function} Express middleware
   */
  api() {
    return createRateLimiter({
      windowMs: config.security.rateLimit.standardWindow,
      max: config.security.rateLimit.standardMax,
      message: "Too many API requests, please try again later",
    });
  },

  /**
   * Login endpoint rate limiter (stricter)
   * @returns {Function} Express middleware
   */
  login() {
    return createRateLimiter({
      windowMs: config.security.rateLimit.loginWindow,
      max: config.security.rateLimit.loginMax,
      keyGenerator: "login",
      message: "Too many login attempts, please try again later",
      skipSuccessfulRequests: true, // Don't count successful logins
    });
  },

  /**
   * Signup endpoint rate limiter (prevents mass account creation)
   * @returns {Function} Express middleware
   */
  signup() {
    return createRateLimiter({
      windowMs: config.security.rateLimit.signupWindow,
      max: config.security.rateLimit.signupMax,
      keyGenerator: "ip",
      message: "Account creation rate limit reached, please try again later",
    });
  },

  /**
   * Password reset rate limiter
   * @returns {Function} Express middleware
   */
  passwordReset() {
    return createRateLimiter({
      windowMs: 60 * 60 * 1000, // 1 hour
      max: 3, // 3 reset attempts per hour
      keyGenerator: (req) => {
        const email = req.body?.email || "anonymous";
        return `pwd-reset:${email}`;
      },
      message: "Too many password reset attempts, please try again later",
    });
  },

  standard() {
    return createRateLimiter({
      windowMs: config.security.rateLimit.standardWindow || 15 * 60 * 1000, // 15 minutes by default
      max: config.security.rateLimit.standardMax || 30, // 30 requests per 15 minutes
      message: "Too many requests, please try again later",
    });
  },

  /**
   * Progressive rate limiter for failed authentication
   * The more failures, the longer the user must wait
   * @returns {Function} Express middleware
   */
  progressive() {
    const attemptTracking = new Map();

    // Clean up tracking map periodically
    setInterval(() => {
      const now = Date.now();
      for (const [key, data] of attemptTracking.entries()) {
        if (now - data.lastFailure > 24 * 60 * 60 * 1000) {
          // 24 hours
          attemptTracking.delete(key);
        }
      }
    }, 60 * 60 * 1000); // Clean up every hour

    return async (req, res, next) => {
      try {
        // Skip if rate limiting is disabled
        if (!config.security.rateLimit.enabled) {
          return next();
        }

        // Get key for this request
        const key =
          req.body?.email || req.body?.username || req.ip || "anonymous";

        // Check if this user has failed attempts
        let trackingData = attemptTracking.get(key);

        if (!trackingData) {
          // First attempt, set up tracking
          trackingData = {
            attempts: 0,
            lastFailure: 0,
            timeout: 0,
          };
          attemptTracking.set(key, trackingData);
        }

        const now = Date.now();

        // If user is in timeout, check if it's expired
        if (trackingData.timeout > now) {
          const remainingSeconds = Math.ceil(
            (trackingData.timeout - now) / 1000
          );

          // Still in timeout period
          throw ApiError.rateLimit(
            `Too many failed attempts. Please try again after ${remainingSeconds} seconds.`,
            { retryAfter: remainingSeconds }
          );
        }

        // Store original end method to track response
        const originalEnd = res.end;
        res.end = function (...args) {
          // Check if this was a failed authentication response
          if (res.statusCode === 401) {
            // Increment attempts and update last failure time
            trackingData.attempts += 1;
            trackingData.lastFailure = Date.now();

            // Calculate progressive timeout
            // 0 for first few failures, then exponential backoff
            if (trackingData.attempts >= 3) {
              // 2^(n-3) seconds timeout (0 for first 3 attempts, then 1, 2, 4, 8, etc.)
              const timeoutSeconds = Math.pow(2, trackingData.attempts - 3);
              trackingData.timeout = Date.now() + timeoutSeconds * 1000;

              // Cap timeout at 30 minutes
              const maxTimeout = Date.now() + 30 * 60 * 1000;
              if (trackingData.timeout > maxTimeout) {
                trackingData.timeout = maxTimeout;
              }

              logger.warn(
                `Progressive rate limit: User ${key} timed out for ${timeoutSeconds} seconds after ${trackingData.attempts} failed attempts`
              );
            }

            attemptTracking.set(key, trackingData);
          } else if (res.statusCode >= 200 && res.statusCode < 300) {
            // Reset on successful authentication
            attemptTracking.delete(key);
          }

          return originalEnd.apply(this, args);
        };

        next();
      } catch (error) {
        if (error instanceof ApiError) {
          return next(error);
        }

        logger.error("Progressive rate limit error:", error);
        next();
      }
    };
  },

  /**
   * Custom rate limiter with specific options
   * @param {Object} options - Rate limiter options
   * @returns {Function} Express middleware
   */
  custom(options) {
    return createRateLimiter(options);
  },
};

module.exports = rateLimiter;
