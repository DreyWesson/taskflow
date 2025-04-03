// src/db/redis.js
const { createClient } = require('redis');
const config = require('../config');

/**
 * Create Redis client with proper error handling and configuration
 */
let redisClient;
let connectionAttempts = 0;
let connectionTimer = null;

try {
  // Only create Redis client if enabled in config
  if (config.REDIS_ENABLED) {
    redisClient = createClient({
      url: config.REDIS_URL,
      socket: {
        reconnectStrategy: (retries) => {
          connectionAttempts = retries;
          if (retries > config.REDIS_MAX_RETRIES) {
            console.error(`Redis retry limit (${config.REDIS_MAX_RETRIES}) reached, giving up`);
            return new Error('Redis retry limit reached, giving up');
          }
          const delay = Math.min(
            Math.pow(2, retries) * config.REDIS_RETRY_DELAY,
            30000 // Maximum 30 seconds delay
          );
          console.log(`Redis reconnecting in ${delay}ms...`);
          return delay;
        },
        connectTimeout: config.REDIS_TIMEOUT || 10000 // Use config timeout or 10 seconds default
      },
      // Set up optional password authentication
      password: config.REDIS_PASSWORD || undefined
    });

    // Setup event handlers
    redisClient.on('error', (err) => {
      console.error('Redis client error:', err);
    });

    redisClient.on('connect', () => {
      console.log('Redis client connected');
      connectionAttempts = 0;
    });

    redisClient.on('reconnecting', () => {
      console.log('Redis client reconnecting');
    });

    redisClient.on('ready', () => {
      console.log('Redis client ready');
      // Clear any connection timers
      if (connectionTimer) {
        clearTimeout(connectionTimer);
        connectionTimer = null;
      }
    });
    
    redisClient.on('end', () => {
      console.log('Redis connection closed');
    });
  } else {
    console.log('Redis is disabled in configuration');
    // Create a mock client that doesn't do anything when Redis is disabled
    redisClient = createMockRedisClient();
  }
} catch (error) {
  console.error('Error initializing Redis client:', error);
  // Create a fallback mock client when Redis initialization fails
  redisClient = createMockRedisClient();
}

/**
 * Creates a mock Redis client for when Redis is disabled or unavailable
 * @returns {Object} Mock Redis client
 */
function createMockRedisClient() {
  return {
    isReady: false,
    connect: async () => {
      console.log('Mock Redis client: connect called');
      return Promise.resolve();
    },
    quit: async () => {
      console.log('Mock Redis client: quit called');
      return Promise.resolve();
    },
    ping: async () => {
      console.log('Mock Redis client: ping called');
      return Promise.resolve('PONG');
    },
    get: async () => {
      console.log('Mock Redis client: get called');
      return Promise.resolve(null);
    },
    set: async () => {
      console.log('Mock Redis client: set called');
      return Promise.resolve(true);
    },
    del: async () => {
      console.log('Mock Redis client: del called');
      return Promise.resolve(0);
    },
    expire: async () => {
      console.log('Mock Redis client: expire called');
      return Promise.resolve(false);
    },
    // Add the custom methods we'll define below
    setWithExpiry: async () => {
      console.log('Mock Redis client: setWithExpiry called');
      return Promise.resolve(false);
    },
    getAndParse: async () => {
      console.log('Mock Redis client: getAndParse called');
      return Promise.resolve(null);
    },
    isAvailable: async () => {
      console.log('Mock Redis client: isAvailable called');
      return Promise.resolve(false);
    }
  };
}

/**
 * Connect to Redis with timeout
 * @returns {Promise<boolean>} Connection success
 */
redisClient.connectWithTimeout = async () => {
  if (!config.REDIS_ENABLED) {
    console.log('Redis is disabled, skipping connection');
    return false;
  }
  
  // If already connected, just return
  if (redisClient.isReady) {
    return true;
  }
  
  try {
    // Set up a timeout promise
    const timeout = new Promise((_, reject) => {
      connectionTimer = setTimeout(() => {
        reject(new Error(`Redis connection timed out after ${config.REDIS_TIMEOUT}ms`));
      }, config.REDIS_TIMEOUT);
    });
    
    // Try to connect with timeout
    await Promise.race([
      redisClient.connect(),
      timeout
    ]);
    
    // Clear timeout if connect succeeded
    if (connectionTimer) {
      clearTimeout(connectionTimer);
      connectionTimer = null;
    }
    
    return true;
  } catch (error) {
    console.error('Redis connection failed:', error.message);
    return false;
  }
};

/**
 * Helper function to set a value with optional expiry
 * @param {string} key - Redis key
 * @param {string|Object} value - Value to store
 * @param {number} expirySeconds - Optional expiry time in seconds
 * @returns {Promise<boolean>} Success indicator
 */
redisClient.setWithExpiry = async (key, value, expirySeconds) => {
  if (!redisClient.isReady) return false;
  try {
    const stringValue = typeof value === 'object' ? JSON.stringify(value) : String(value);
    await redisClient.set(key, stringValue);
    if (expirySeconds) {
      await redisClient.expire(key, expirySeconds);
    }
    return true;
  } catch (error) {
    console.error(`Error setting Redis key "${key}":`, error);
    return false;
  }
};

/**
 * Helper function to get a value with automatic JSON parsing
 * @param {string} key - Redis key
 * @returns {Promise<*>} Retrieved value, parsed if JSON
 */
redisClient.getAndParse = async (key) => {
  if (!redisClient.isReady) return null;
  try {
    const value = await redisClient.get(key);
    if (!value) return null;
    // Try to parse as JSON, return raw string if not JSON
    try {
      return JSON.parse(value);
    } catch (e) {
      return value;
    }
  } catch (error) {
    console.error(`Error getting Redis key "${key}":`, error);
    return null;
  }
};

/**
 * Check if Redis is available
 * @returns {Promise<boolean>} True if Redis is available
 */
redisClient.isAvailable = async () => {
  if (!config.REDIS_ENABLED) return false;
  if (!redisClient.isReady) return false;
  
  try {
    await redisClient.ping();
    return true;
  } catch (error) {
    console.error('Redis ping failed:', error);
    return false;
  }
};

/**
 * Get Redis connection status for health checks
 * @returns {Object} Redis status information
 */
redisClient.getStatus = () => {
  return {
    enabled: config.REDIS_ENABLED,
    connected: redisClient.isReady,
    connectionAttempts,
    url: config.REDIS_URL.replace(/:[^:]*@/, ':***@') // Hide password in URL
  };
};

module.exports = redisClient;