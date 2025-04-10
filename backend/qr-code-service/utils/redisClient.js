// const Redis = require("ioredis");
const config = require("../config");

// const redisClient = new Redis({
//     host: config.REDIS_HOST || "localhost",
//     port: config.REDIS_PORT || 6379,
//     password: config.REDIS_PASSWORD || undefined,
//     retryStrategy: (times) => Math.min(times * 50, 2000),
// });

// redisClient.on("connect", () => console.log("Redis client connected"));
// redisClient.on("error", (err) => console.error("Redis connection error:", err));

// module.exports = redisClient;

// utils/redisClient.js
const Redis = require('ioredis');

const redisClient = new Redis({
  host: config.REDIS_HOST || 'localhost',
  port: config.REDIS_PORT || 6379,
  password: config.REDIS_PASSWORD, // Optional
  retryStrategy: (times) => {
    // Exponential backoff with a maximum of 30 seconds
    return Math.min(times * 50, 30000);
  },
  connectTimeout: 10000, // 10 seconds
  maxRetriesPerRequest: 3,
});

redisClient.on('connect', () => {
  console.log('Redis client connected successfully');
});

redisClient.on('error', (err) => {
  console.error('Redis connection error:', err);
});

redisClient.on('close', () => {
  console.warn('Redis connection closed');
});

module.exports = redisClient;