/**
 * API Routes Configuration
 * Configures and exports all API routes
 */

const express = require('express');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const roleRoutes = require('./roleRoutes');
const config = require('../config');
const { getCsrfToken } = require('../middlewares/security/csrfMiddleware');
const crypto = require('crypto');
const postgres = require('../db/postgres');

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'auth-service',
    version: process.env.SERVICE_VERSION || '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/roles', roleRoutes);

/**
 * @swagger
 * /csrf-token:
 *   get:
 *     tags:
 *       - Authentication
 *     summary: Get CSRF token
 *     description: Retrieve a CSRF token for form submissions
 *     responses:
 *       200:
 *         description: CSRF token retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 csrfToken:
 *                   type: string
 *                   description: CSRF token to be used in subsequent requests
 *     security: []
 */
router.get('/csrf-token', async (req, res) => {
  const token = await getCsrfToken(req, res);
  res.json({ csrfToken: token });
});

if (config.server.isDevelopment) {
  // Generate a random secret key that will be valid for this server instance
  const MIGRATION_SECRET = crypto.randomBytes(16).toString('hex');
  console.log(`Migration secret key: ${MIGRATION_SECRET}`);
  
  router.get('/db-migrate', async (req, res) => {
    // Check secret key for basic security
    if (req.query.key !== MIGRATION_SECRET) {
      return res.status(403).json({ success: false, message: 'Invalid migration key' });
    }
    
    try {
      // Add verification_token column to users table if it doesn't exist
      await postgres.query(`
        DO $$
        BEGIN
          IF NOT EXISTS (
            SELECT FROM information_schema.columns 
            WHERE table_name = 'users' AND column_name = 'verification_token'
          ) THEN
            ALTER TABLE users ADD COLUMN verification_token VARCHAR(255);
          END IF;
          
          IF NOT EXISTS (
            SELECT FROM information_schema.columns 
            WHERE table_name = 'users' AND column_name = 'metadata'
          ) THEN
            ALTER TABLE users ADD COLUMN metadata JSONB DEFAULT '{}';
          END IF;
        END $$;
      `);
      
      // Create auth_activities table if it doesn't exist
      await postgres.query(`
        CREATE TABLE IF NOT EXISTS auth_activities (
          id UUID PRIMARY KEY,
          activity_type VARCHAR(50) NOT NULL,
          user_id UUID,
          email VARCHAR(255),
          success BOOLEAN NOT NULL DEFAULT false,
          ip_address VARCHAR(45),
          user_agent TEXT,
          details JSONB,
          created_at TIMESTAMP NOT NULL DEFAULT NOW(),
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        );
      `);
      
      res.json({ success: true, message: 'Migrations completed successfully' });
    } catch (error) {
      console.error('Migration error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  });
 }


// Not found handler for API routes
router.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

module.exports = router;