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
 * @swagger
 * /health:
 *   get:
 *     summary: Basic health check
 *     description: Simple endpoint to check if the service is up
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is operational
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

/**
 * @swagger
 * /health/ready:
 *   get:
 *     summary: Readiness check
 *     description: Checks if all critical dependencies are ready
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: All services are ready
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ready
 *                 checks:
 *                   type: object
 *                   properties:
 *                     postgres:
 *                       type: boolean
 *                     redis:
 *                       type: boolean
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       503:
 *         description: One or more services are not ready
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: not ready
 *                 checks:
 *                   type: object
 *                   properties:
 *                     postgres:
 *                       type: boolean
 *                     redis:
 *                       type: boolean
 *                 timestamp:
 *                   type: string
 *                   format: date-time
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
 * @swagger
 * /health/live:
 *   get:
 *     summary: Liveness probe
 *     description: Simple endpoint to check if the service is alive
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is alive
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: alive
 *                 uptime:
 *                   type: number
 *                   description: Server uptime in seconds
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 */
router.get('/health/live', (req, res) => {
  res.status(200).json({
    status: 'alive',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

/**
 * @swagger
 * /health/details:
 *   get:
 *     summary: Detailed health check
 *     description: Comprehensive health check with system and service details
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Detailed health information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: healthy
 *                 checks:
 *                   type: object
 *                   properties:
 *                     postgres:
 *                       type: boolean
 *                     redis:
 *                       type: boolean
 *                 memory:
 *                   type: object
 *                   properties:
 *                     rss:
 *                       type: number
 *                       description: Resident Set Size in MB
 *                     heapTotal:
 *                       type: number
 *                       description: Total heap memory in MB
 *                     heapUsed:
 *                       type: number
 *                       description: Used heap memory in MB
 *                     external:
 *                       type: number
 *                       description: External memory in MB
 *                 system:
 *                   type: object
 *                   properties:
 *                     nodeVersion:
 *                       type: string
 *                     platform:
 *                       type: string
 *                     cpuUsage:
 *                       type: object
 *                     uptime:
 *                       type: number
 *                       description: System uptime in seconds
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       503:
 *         description: One or more services are not healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: unhealthy
 *                 checks:
 *                   type: object
 *                   properties:
 *                     postgres:
 *                       type: boolean
 *                     redis:
 *                       type: boolean
 *                 timestamp:
 *                   type: string
 *                   format: date-time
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