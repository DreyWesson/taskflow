/**
 * Redis client connection and utility methods
 * Handles connection, retries, and provides helper methods
 */

const { createClient } = require('redis');
const config = require('../config');
const logger = console; // TODO: Replace with actual logger when implemented

// Maximum retry attempts for Redis connection
const MAX_RETRY_ATTEMPTS = 5;
// Delay between retry attempts (with exponential backoff)
const RETRY_DELAY_BASE = 1000;

// Connection tracking
let client = null;
let isConnected = false;
let connectionAttempts = 0;
let connectionError = null;

// Fallback behavior when Redis is unavailable
const inMemoryCache = new Map();
let useInMemoryFallback = false;

/**
 * Create and configure a Redis client
 * @returns {RedisClient} Configured Redis client
 */
const createRedisClient = () => {
  const redisConfig = config.redis.connectionString
    ? { url: config.redis.connectionString }
    : {
        socket: {
          host: config.redis.host,
          port: config.redis.port
        },
        password: config.redis.password || undefined,
        database: config.redis.db
      };

  // Create client with error handling
  const newClient = createClient(redisConfig);

  // Set up event listeners for connection monitoring
  newClient.on('error', (err) => {
    connectionError = err;
    isConnected = false;
    
    if (!useInMemoryFallback) {
      logger.error('Redis client error:', err);
      useInMemoryFallback = config.server.isDevelopment;
      
      if (useInMemoryFallback) {
        logger.warn('Using in-memory fallback for Redis operations');
      }
    }
  });

  newClient.on('connect', () => {
    logger.info('Redis client connected');
    isConnected = true;
    connectionError = null;
    connectionAttempts = 0;
    useInMemoryFallback = false;
  });

  newClient.on('reconnecting', () => {
    logger.info('Redis client reconnecting...');
  });

  newClient.on('end', () => {
    logger.info('Redis client connection closed');
    isConnected = false;
  });

  return newClient;
};

/**
 * Initialize the Redis client with retry logic
 * @returns {Promise<RedisClient>} Connected Redis client
 */
const initialize = async () => {
  if (client) {
    return client; // Return existing client if already initialized
  }

  client = createRedisClient();
  return connectWithRetry();
};

/**
 * Connect to Redis with retry logic
 * @returns {Promise<RedisClient>} Connected Redis client
 */
const connectWithRetry = async () => {
  connectionAttempts++;
  const retryDelay = RETRY_DELAY_BASE * Math.pow(2, connectionAttempts - 1);
  
  try {
    // Connect to Redis
    await client.connect();
    logger.info('Successfully connected to Redis');
    isConnected = true;
    connectionAttempts = 0;
    useInMemoryFallback = false;
    return client;
  } catch (error) {
    isConnected = false;
    connectionError = error;
    
    if (connectionAttempts < MAX_RETRY_ATTEMPTS) {
      logger.warn(
        `Failed to connect to Redis (attempt ${connectionAttempts}/${MAX_RETRY_ATTEMPTS}). ` +
        `Retrying in ${retryDelay}ms...`
      );
      
      // Wait and retry
      await new Promise(resolve => setTimeout(resolve, retryDelay));
      return connectWithRetry();
    }
    
    logger.error('Max Redis connection attempts reached. Giving up.', error);
    
    // Enable fallback if in development
    if (config.server.isDevelopment) {
      logger.warn('Enabling in-memory fallback for Redis operations');
      useInMemoryFallback = true;
      return client; // Return the client even though it's not connected
    }
    
    throw new Error(`Could not connect to Redis after ${MAX_RETRY_ATTEMPTS} attempts: ${error.message}`);
  }
};

/**
 * Get full key with prefix
 * @param {string} key - The key to prefix
 * @returns {string} Key with prefix
 */
const getFullKey = (key) => {
  return `${config.redis.keyPrefix}${key}`;
};

/**
 * Set a value in Redis with optional expiry
 * @param {string} key - Key to set
 * @param {any} value - Value to store (will be JSON stringified)
 * @param {number} [expiry=null] - Expiry time in seconds (optional)
 * @returns {Promise<boolean>} Success status
 */
const set = async (key, value, expiry = null) => {
  try {
    if (useInMemoryFallback) {
      const fullKey = getFullKey(key);
      inMemoryCache.set(fullKey, {
        value: JSON.stringify(value),
        expiry: expiry ? Date.now() + (expiry * 1000) : null
      });
      return true;
    }

    if (!isConnected) {
      await connectWithRetry();
    }

    const fullKey = getFullKey(key);
    const stringValue = JSON.stringify(value);
    
    if (expiry) {
      await client.setEx(fullKey, expiry, stringValue);
    } else {
      await client.set(fullKey, stringValue);
    }
    
    return true;
  } catch (error) {
    logger.error(`Error setting Redis key ${key}:`, error);
    
    // Try fallback if enabled
    if (config.server.isDevelopment && !useInMemoryFallback) {
      useInMemoryFallback = true;
      logger.warn('Switching to in-memory fallback after Redis error');
      return set(key, value, expiry);
    }
    
    return false;
  }
};

/**
 * Get and parse a value from Redis
 * @param {string} key - Key to get
 * @returns {Promise<any>} Parsed value or null if not found
 */
const get = async (key) => {
  try {
    if (useInMemoryFallback) {
      const fullKey = getFullKey(key);
      const cached = inMemoryCache.get(fullKey);
      
      // Check if cached item exists and is not expired
      if (cached) {
        if (cached.expiry && cached.expiry < Date.now()) {
          inMemoryCache.delete(fullKey);
          return null;
        }
        return JSON.parse(cached.value);
      }
      
      return null;
    }

    if (!isConnected) {
      await connectWithRetry();
    }

    const fullKey = getFullKey(key);
    const value = await client.get(fullKey);
    
    if (!value) {
      return null;
    }
    
    return JSON.parse(value);
  } catch (error) {
    logger.error(`Error getting Redis key ${key}:`, error);
    
    // Try fallback if enabled
    if (config.server.isDevelopment && !useInMemoryFallback) {
      useInMemoryFallback = true;
      logger.warn('Switching to in-memory fallback after Redis error');
      return get(key);
    }
    
    return null;
  }
};

/**
 * Delete a key from Redis
 * @param {string} key - Key to delete
 * @returns {Promise<boolean>} Success status
 */
const del = async (key) => {
  try {
    if (useInMemoryFallback) {
      const fullKey = getFullKey(key);
      return inMemoryCache.delete(fullKey);
    }

    if (!isConnected) {
      await connectWithRetry();
    }

    const fullKey = getFullKey(key);
    await client.del(fullKey);
    return true;
  } catch (error) {
    logger.error(`Error deleting Redis key ${key}:`, error);
    
    // Try fallback if enabled
    if (config.server.isDevelopment && !useInMemoryFallback) {
      useInMemoryFallback = true;
      logger.warn('Switching to in-memory fallback after Redis error');
      return del(key);
    }
    
    return false;
  }
};

/**
 * Set expiry time on an existing key
 * @param {string} key - Key to set expiry on
 * @param {number} expiry - Expiry time in seconds
 * @returns {Promise<boolean>} Success status
 */
const expire = async (key, expiry) => {
  try {
    if (useInMemoryFallback) {
      const fullKey = getFullKey(key);
      const cached = inMemoryCache.get(fullKey);
      
      if (cached) {
        cached.expiry = Date.now() + (expiry * 1000);
        return true;
      }
      
      return false;
    }

    if (!isConnected) {
      await connectWithRetry();
    }

    const fullKey = getFullKey(key);
    return await client.expire(fullKey, expiry);
  } catch (error) {
    logger.error(`Error setting expiry on Redis key ${key}:`, error);
    
    // Try fallback if enabled
    if (config.server.isDevelopment && !useInMemoryFallback) {
      useInMemoryFallback = true;
      logger.warn('Switching to in-memory fallback after Redis error');
      return expire(key, expiry);
    }
    
    return false;
  }
};

/**
 * Increment a counter in Redis
 * @param {string} key - Key to increment
 * @param {number} [amount=1] - Amount to increment by
 * @param {number} [expiry=null] - Optional expiry to set if key is created
 * @returns {Promise<number>} New value or null on failure
 */
const increment = async (key, amount = 1, expiry = null) => {
  try {
    if (useInMemoryFallback) {
      const fullKey = getFullKey(key);
      const cached = inMemoryCache.get(fullKey);
      
      let newValue = amount;
      if (cached) {
        const currentValue = JSON.parse(cached.value);
        newValue = (typeof currentValue === 'number' ? currentValue : 0) + amount;
        cached.value = JSON.stringify(newValue);
        
        if (expiry) {
          cached.expiry = Date.now() + (expiry * 1000);
        }
      } else {
        inMemoryCache.set(fullKey, {
          value: JSON.stringify(newValue),
          expiry: expiry ? Date.now() + (expiry * 1000) : null
        });
      }
      
      return newValue;
    }

    if (!isConnected) {
      await connectWithRetry();
    }

    const fullKey = getFullKey(key);
    const newValue = await client.incrBy(fullKey, amount);
    
    // Set expiry if provided and key was just created (value equals increment amount)
    if (expiry && newValue === amount) {
      await client.expire(fullKey, expiry);
    }
    
    return newValue;
  } catch (error) {
    logger.error(`Error incrementing Redis key ${key}:`, error);
    
    // Try fallback if enabled
    if (config.server.isDevelopment && !useInMemoryFallback) {
      useInMemoryFallback = true;
      logger.warn('Switching to in-memory fallback after Redis error');
      return increment(key, amount, expiry);
    }
    
    return null;
  }
};

/**
 * Check if a key exists in Redis
 * @param {string} key - Key to check
 * @returns {Promise<boolean>} True if key exists
 */
const exists = async (key) => {
  try {
    if (useInMemoryFallback) {
      const fullKey = getFullKey(key);
      const cached = inMemoryCache.get(fullKey);
      
      if (cached) {
        if (cached.expiry && cached.expiry < Date.now()) {
          inMemoryCache.delete(fullKey);
          return false;
        }
        return true;
      }
      
      return false;
    }

    if (!isConnected) {
      await connectWithRetry();
    }

    const fullKey = getFullKey(key);
    return await client.exists(fullKey) === 1;
  } catch (error) {
    logger.error(`Error checking if Redis key ${key} exists:`, error);
    
    // Try fallback if enabled
    if (config.server.isDevelopment && !useInMemoryFallback) {
      useInMemoryFallback = true;
      logger.warn('Switching to in-memory fallback after Redis error');
      return exists(key);
    }
    
    return false;
  }
};

/**
 * Clear all keys with the configured prefix
 * @returns {Promise<boolean>} Success status
 */
const clear = async () => {
  try {
    if (useInMemoryFallback) {
      const prefix = config.redis.keyPrefix;
      
      for (const key of inMemoryCache.keys()) {
        if (key.startsWith(prefix)) {
          inMemoryCache.delete(key);
        }
      }
      
      return true;
    }

    if (!isConnected) {
      await connectWithRetry();
    }

    // Get all keys with the prefix
    const pattern = `${config.redis.keyPrefix}*`;
    const keys = await client.keys(pattern);
    
    if (keys.length > 0) {
      await client.del(keys);
    }
    
    return true;
  } catch (error) {
    logger.error('Error clearing Redis keys:', error);
    
    // Try fallback if enabled
    if (config.server.isDevelopment && !useInMemoryFallback) {
      useInMemoryFallback = true;
      logger.warn('Switching to in-memory fallback after Redis error');
      return clear();
    }
    
    return false;
  }
};

/**
 * Check if the Redis connection is healthy
 * @returns {Promise<boolean>} True if connection is healthy
 */
const healthCheck = async () => {
  try {
    if (useInMemoryFallback) {
      return true; // Fallback is always "healthy"
    }

    if (!isConnected) {
      await connectWithRetry();
    }

    // Simple ping command to check connection
    await client.ping();
    return true;
  } catch (error) {
    logger.error('Redis health check failed:', error);
    return false;
  }
};

/**
 * Close the Redis client connection
 * @returns {Promise<void>}
 */
const close = async () => {
  if (client && isConnected) {
    logger.info('Closing Redis client connection');
    await client.quit();
    client = null;
    isConnected = false;
  }
  
  // Clear in-memory fallback cache
  if (useInMemoryFallback) {
    inMemoryCache.clear();
    useInMemoryFallback = false;
  }
};

module.exports = {
  initialize,
  set,
  get,
  del,
  expire,
  increment,
  exists,
  clear,
  healthCheck,
  close,
  get isConnected() {
    return isConnected;
  },
  get isFallbackActive() {
    return useInMemoryFallback;
  }
};