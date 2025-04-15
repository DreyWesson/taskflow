// src/routes/healthRoutes.js
const express = require('express');
const { sequelize } = require('../models');

const router = express.Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     description: Checks the health of the application and database connection
 *     tags: [Health]
 *     security: []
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
 *                   example: ok
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 version:
 *                   type: string
 *                 services:
 *                   type: object
 *                   properties:
 *                     database:
 *                       type: object
 *                       properties:
 *                         status:
 *                           type: string
 *                           example: ok
 *       503:
 *         description: Service is unhealthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 details:
 *                   type: object
 */
router.get('/', async (req, res) => {
  const healthStatus = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    services: {
      database: {
        status: 'ok'
      }
    }
  };
  
  try {
    // Test database connection
    await sequelize.authenticate();
  } catch (error) {
    healthStatus.status = 'error';
    healthStatus.services.database.status = 'error';
    // healthStatus.services.database.message = 'Database connection failed';
    healthStatus.details = {
      database: {
        message: 'Database connection failed'
      }
    };
    
    return res.status(503).json(healthStatus);
  }
  
  res.status(200).json(healthStatus);
});

module.exports = router;