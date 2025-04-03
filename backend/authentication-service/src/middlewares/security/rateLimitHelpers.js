/**
 * Rate Limiting Helper Functions
 * Provides storage backends and utilities for rate limiting
 */

const redis = require('../../db/redis');
const config = require('../../config');

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Create a Redis-backed store for rate limiting
 * @returns {Object} Redis store implementation
 */
const createRedisStore = () => {
  return {
    /**
     * Increment a counter for a key
     * @param {string} key - The rate limit key
     * @param {number} windowMs - Expiry time in milliseconds
     * @returns {Promise<{current: number, resetTime: number}>} Current count and reset time
     */
    async increment(key, windowMs) {
      try {
        // Convert windowMs to seconds for Redis TTL
        const windowSeconds = Math.ceil(windowMs / 1000);
        const keyName = `ratelimit:${key}`;
        
        // Check if key exists
        const exists = await redis.exists(keyName);
        
        // Increment counter
        const count = await redis.increment(keyName, 1, windowSeconds);
        
        // Get expiry time if we just created the key
        let ttl = windowSeconds;
        if (exists) {
          ttl = await redis.client.ttl(keyName);
        }
        
        // Calculate reset time
        const resetTime = Date.now() + (ttl * 1000);
        
        return { current: count, resetTime };
      } catch (error) {
        logger.error('Redis rate limit store error:', error);
        // Fall back to allowing the request on error
        return { current: 0, resetTime: Date.now() + windowMs };
      }
    },
    
    /**
     * Decrement a counter for a key
     * @param {string} key - The rate limit key
     * @returns {Promise<void>}
     */
    async decrement(key) {
      try {
        const keyName = `ratelimit:${key}`;
        await redis.increment(keyName, -1);
      } catch (error) {
        logger.error('Redis rate limit store decrement error:', error);
      }
    },
    
    /**
     * Reset a rate limit counter
     * @param {string} key - The rate limit key
     * @returns {Promise<void>}
     */
    async reset(key) {
      try {
        const keyName = `ratelimit:${key}`;
        await redis.del(keyName);
      } catch (error) {
        logger.error('Redis rate limit store reset error:', error);
      }
    }
  };
};

/**
 * Create a memory-backed store for rate limiting
 * @returns {Object} Memory store implementation
 */
const createMemoryStore = () => {
  const hits = new Map();
  
  // Clean up expired entries every 5 minutes
  setInterval(() => {
    const now = Date.now();
    for (const [key, value] of hits.entries()) {
      if (value.resetTime <= now) {
        hits.delete(key);
      }
    }
  }, 5 * 60 * 1000);
  
  return {
    /**
     * Increment a counter for a key
     * @param {string} key - The rate limit key
     * @param {number} windowMs - Expiry time in milliseconds
     * @returns {Promise<{current: number, resetTime: number}>} Current count and reset time
     */
    async increment(key, windowMs) {
      let entry = hits.get(key);
      const now = Date.now();
      
      if (!entry || entry.resetTime <= now) {
        // Create new entry if doesn't exist or expired
        entry = {
          count: 0,
          resetTime: now + windowMs
        };
      }
      
      // Increment the counter
      entry.count += 1;
      hits.set(key, entry);
      
      return { current: entry.count, resetTime: entry.resetTime };
    },
    
    /**
     * Decrement a counter for a key
     * @param {string} key - The rate limit key
     * @returns {Promise<void>}
     */
    async decrement(key) {
      const entry = hits.get(key);
      if (entry && entry.count > 0) {
        entry.count -= 1;
        hits.set(key, entry);
      }
    },
    
    /**
     * Reset a rate limit counter
     * @param {string} key - The rate limit key
     * @returns {Promise<void>}
     */
    async reset(key) {
      hits.delete(key);
    }
  };
};

/**
 * Get the appropriate store based on configuration and Redis availability
 * @returns {Object} Rate limit store implementation
 */
const getStore = () => {
  // Use Redis in production if connected
  if (config.server.isProduction && redis.isConnected) {
    return createRedisStore();
  }
  
  // Fall back to memory store
  return createMemoryStore();
};

/**
 * Get key generator function for specific limiter type
 * @param {string} type - Type of limiter (ip, user, custom)
 * @returns {Function} Key generator function
 */
const getKeyGenerator = (type) => {
  switch (type) {
    case 'ip':
      return (req) => {
        return req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
      };
      
    case 'user':
      return (req) => {
        return req.user ? `user:${req.user.id}` : `ip:${req.ip || 'anonymous'}`;
      };
      
    case 'endpoint':
      return (req) => {
        const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
        return `${req.method}:${req.path}:${ip}`;
      };
      
    case 'login':
      return (req) => {
        // Use email/username from login attempt
        const identifier = req.body?.email || req.body?.username || 'anonymous';
        const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
        return `login:${identifier}:${ip}`;
      };
      
    default:
      // Custom key generator function
      if (typeof type === 'function') {
        return type;
      }
      
      // Default to IP-based limiting
      return getKeyGenerator('ip');
  }
};

module.exports = {
  getStore,
  getKeyGenerator
};