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
const getHealth = async (req, res) => {
    try {
      // Check Redis connection
      let redisStatus = 'UP';
      try {
        // Ping Redis to check connection
        await req.redisClient.ping();
      } catch (error) {
        redisStatus = 'DOWN';
        req.logger.error(`Redis health check failed: ${error.message}`);
      }
      
      // Get package info
      const { version } = require('../package.json');
      
      res.status(200).json({
        status: redisStatus === 'UP' ? 'UP' : 'DEGRADED',
        service: 'qr-code-service',
        timestamp: new Date().toISOString(),
        version,
        details: {
          redis: {
            status: redisStatus
          }
        }
      });
    } catch (error) {
      req.logger.error(`Health check failed: ${error.message}`);
      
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