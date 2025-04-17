/**
 * API Routes Configuration
 * Configures and exports all API routes
 */

const express = require("express");
const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const roleRoutes = require("./roleRoutes");
const config = require("../config");
const { getCsrfToken } = require("../middlewares/security/csrfMiddleware");
const crypto = require("crypto");
const postgres = require("../db/postgres");
const runMigrations = require("../../migrations/db-migration");

const router = express.Router();

// Health check endpoint
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "auth-service",
    version: process.env.SERVICE_VERSION || "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// Mount routes
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/roles", roleRoutes);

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
router.get("/csrf-token", async (req, res) => {
  const token = await getCsrfToken(req, res);
  res.json({ csrfToken: token });
});

if (config.server.isDevelopment) {
  // Generate a random secret key that will be valid for this server instance
  const MIGRATION_SECRET = crypto.randomBytes(16).toString("hex");
  console.log(`Migration secret key: ${MIGRATION_SECRET}`);

  /**
   * @swagger
   * /db-migrate:
   *   get:
   *     tags:
   *       - Development
   *     summary: Run database migrations
   *     description: >
   *       Executes database schema migrations in development environment.
   *       Requires a valid secret key as query parameter.
   *     parameters:
   *       - in: query
   *         name: key
   *         required: true
   *         schema:
   *           type: string
   *         description: Migration secret key generated at server startup - docker logs auth-service | grep "Migration secret key"
   *     responses:
   *       200:
   *         description: Migrations executed successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 message:
   *                   type: string
   *                   example: "Migrations completed successfully"
   *       403:
   *         description: Invalid migration key
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: false
   *                 message:
   *                   type: string
   *                   example: "Invalid migration key"
   *       500:
   *         description: Migration error
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: false
   *                 error:
   *                   type: string
   *                   example: "Error message describing what went wrong"
   *     security: []
   */
  //   router.get("/db-migrate", async (req, res) => {
  //     // Check secret key for basic security
  //     if (req.query.key !== MIGRATION_SECRET) {
  //       return res
  //         .status(403)
  //         .json({ success: false, message: "Invalid migration key" });
  //     }

  //     try {
  //       // 1. Existing user table modifications
  //       await postgres.query(`
  //   DO $$
  //   BEGIN
  //     IF NOT EXISTS (
  //       SELECT FROM information_schema.columns
  //       WHERE table_name = 'users' AND column_name = 'verification_token'
  //     ) THEN
  //       ALTER TABLE users ADD COLUMN verification_token VARCHAR(255);
  //     END IF;

  //     IF NOT EXISTS (
  //       SELECT FROM information_schema.columns
  //       WHERE table_name = 'users' AND column_name = 'metadata'
  //     ) THEN
  //       ALTER TABLE users ADD COLUMN metadata JSONB DEFAULT '{}';
  //     END IF;
  //   END $$;
  // `);

  //       // 2. Create activities table
  //       await postgres.query(`
  //   CREATE TABLE IF NOT EXISTS auth_activities (
  //     id UUID PRIMARY KEY,
  //     activity_type VARCHAR(50) NOT NULL,
  //     user_id UUID,
  //     email VARCHAR(255),
  //     success BOOLEAN NOT NULL DEFAULT false,
  //     ip_address VARCHAR(45),
  //     user_agent TEXT,
  //     details JSONB,
  //     created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  //     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
  //   );
  // `);

  //       // 3. Add MFA support (your new addition)
  //       await postgres.query(`
  //   ALTER TABLE users
  //   ADD COLUMN IF NOT EXISTS mfa_enabled BOOLEAN DEFAULT false,
  //   ADD COLUMN IF NOT EXISTS mfa_secret VARCHAR(100);
  // `);

  //       res.json({ success: true, message: "Migrations completed successfully" });
  //     } catch (error) {
  //       console.error("Migration error:", error);
  //       res.status(500).json({ success: false, error: error.message });
  //     }
  //   });
  router.get("/db-migrate", async (req, res) => {
    if (req.query.key !== MIGRATION_SECRET) {
      return res
        .status(403)
        .json({ success: false, message: "Invalid migration key" });
    }

    try {
      const result = await runMigrations();
      res.json(result);
    } catch (error) {
      console.error("Migration error:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });
}

// Not found handler for API routes
router.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

module.exports = router;
