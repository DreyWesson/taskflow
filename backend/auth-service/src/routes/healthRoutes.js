/**
 * Health check routes
 * Provides endpoints for service health monitoring and kubernetes probes
 */

const express = require('express');
const router = express.Router();
const { asyncHandler } = require('../utils/apiError');
const postgres = require('../db/postgres');
const redis = require('../db/redis');

/**
 * @route GET /health
 * @desc Basic health check endpoint
 * @access Public
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

/**
 * @route GET /health/ready
 * @desc Readiness probe endpoint for Kubernetes
 * @access Public
 */
router.get('/health/ready', asyncHandler(async (req, res) => {
  // Check PostgreSQL connection
  const pgStatus = await postgres.healthCheck();
  
  // Check Redis connection if enabled
  const redisStatus = await redis.healthCheck();
  
  if (pgStatus && redisStatus) {
    return res.status(200).json({
      status: 'ready',
      checks: {
        postgres: true,
        redis: true
      },
      timestamp: new Date().toISOString()
    });
  }
  
  // If any dependency is not healthy, return 503
  const statusCode = 503;
  res.status(statusCode).json({
    status: 'not ready',
    checks: {
      postgres: pgStatus,
      redis: redisStatus
    },
    timestamp: new Date().toISOString()
  });
}));

/**
 * @route GET /health/live
 * @desc Liveness probe endpoint for Kubernetes
 * @access Public
 */
router.get('/health/live', (req, res) => {
  res.status(200).json({
    status: 'alive',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

/**
 * @route GET /health/details
 * @desc Detailed health check with dependencies
 * @access Public
 */
router.get('/health/details', asyncHandler(async (req, res) => {
  // Check PostgreSQL connection
  const pgStatus = await postgres.healthCheck();
  
  // Check Redis connection
  const redisStatus = await redis.healthCheck();
  
  // Calculate memory usage
  const memoryUsage = process.memoryUsage();
  const memoryUsageMB = {
    rss: Math.round(memoryUsage.rss / 1024 / 1024),
    heapTotal: Math.round(memoryUsage.heapTotal / 1024 / 1024),
    heapUsed: Math.round(memoryUsage.heapUsed / 1024 / 1024),
    external: Math.round(memoryUsage.external / 1024 / 1024)
  };
  
  // Get system info
  const systemInfo = {
    nodeVersion: process.version,
    platform: process.platform,
    cpuUsage: process.cpuUsage(),
    uptime: process.uptime()
  };
  
  const allHealthy = pgStatus && redisStatus;
  const statusCode = allHealthy ? 200 : 503;
  
  res.status(statusCode).json({
    status: allHealthy ? 'healthy' : 'unhealthy',
    checks: {
      postgres: pgStatus,
      redis: redisStatus
    },
    memory: memoryUsageMB,
    system: systemInfo,
    timestamp: new Date().toISOString()
  });
}));

module.exports = router;