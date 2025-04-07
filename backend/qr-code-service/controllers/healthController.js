// controllers/healthController.js

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: UP
 *                 service:
 *                   type: string
 *                   example: qr-code-service
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 version:
 *                   type: string
 *                 details:
 *                   type: object
 */
const { version } = require('../package.json');
const getHealth = async (req, res) => {
  try {
    // Check Redis connection
    let redisStatus = 'UP';
    try {
      // Ensure Redis client exists and ping it
      if (req.redisClient && typeof req.redisClient.ping === 'function') {
        await req.redisClient.ping();
      } else {
        redisStatus = 'DOWN';
      }
    } catch (error) {
      redisStatus = 'DOWN';
      // Use console.error as fallback if logger is unavailable
      (req.logger?.error || console.error)(`Redis health check failed: ${error.message}`);
    }

    // Check PostgreSQL connection
    let dbStatus = 'NOT_CONFIGURED';
    if (req.db && req.db.sequelize) {
      try {
        await req.db.sequelize.authenticate();
        dbStatus = 'UP';
      } catch (error) {
        dbStatus = 'DOWN';
        (req.logger?.error || console.error)(`Database health check failed: ${error.message}`);
      }
    }

    // Get package info
    // const { version } = require('../package.json');

    // Service is UP if at least Redis is available
    const serviceStatus = redisStatus === 'UP' ? 'UP' : 'DOWN';

    res.status(200).json({
      status: serviceStatus,
      service: 'qr-code-service',
      timestamp: new Date().toISOString(),
      version,
      details: {
        redis: {
          status: redisStatus
        },
        database: {
          status: dbStatus,
          type: 'postgresql'
        }
      }
    });
  } catch (error) {
    // Use console.error as fallback if logger is unavailable
    (req.logger?.error || console.error)(`Health check failed: ${error.message}`);
    
    res.status(503).json({
      status: 'DOWN',
      service: 'qr-code-service',
      timestamp: new Date().toISOString(),
      error: error.message
    });
  }
};

module.exports = {
  getHealth
};