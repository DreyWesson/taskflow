/**
 * Server entry point for the authentication service
 * Handles server startup, database connections, and graceful shutdown
 */

const http = require('http');
const config = require('./config');
const app = require('./app');
const logger = require('./utils/logger'); // Assuming a centralized logger

// Initialize HTTP server with the Express app
const server = http.createServer(app);

/**
 * Start the server after initializing components
 */
const startServer = async () => {
  logger.info('Starting authentication service...');

  // Validate configuration in production
  if (config.server.isProduction) {
    try {
      config.validateConfig();
    } catch (error) {
      logger.error('Configuration validation failed:', error.message);
      process.exit(1);
    }
  }

  try {
    // Initialize application components
    const initialized = await app.initialize();
    
    if (!initialized) {
      logger.error('Failed to initialize application components');
      process.exit(1);
    }

    // Start the HTTP server
    server.listen(config.server.port, () => {
      logger.info(`Authentication service running on port ${config.server.port} in ${config.server.env} mode`);
      logger.info(`API available at ${config.server.apiBaseUrl}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

/**
 * Perform graceful shutdown
 * @param {string} signal - The signal that triggered the shutdown
 */
const gracefulShutdown = async (signal) => {
  logger.info(`${signal} received. Starting graceful shutdown...`);

  // Set a timeout for forceful shutdown if graceful shutdown takes too long
  const forceShutdownTimeout = setTimeout(() => {
    logger.error('Forceful shutdown initiated after timeout');
    process.exit(1);
  }, 30000); // 30 seconds timeout

  try {
    // Stop accepting new connections
    server.close(() => {
      logger.info('HTTP server closed');
    });

    // Wait for active connections to finish
    const activeConnections = Object.keys(server._connections || {}).length;
    if (activeConnections > 0) {
      logger.info(`Waiting for ${activeConnections} active connections to close`);
    }

    // Close database connections
    const postgres = require('./db/postgres');
    const redis = require('./db/redis');
    
    logger.info('Closing database connections...');
    await Promise.allSettled([
      redis.close().then(() => logger.info('Redis connection closed')),
      postgres.close().then(() => logger.info('PostgreSQL connection closed'))
    ]);

    clearTimeout(forceShutdownTimeout);
    logger.info('Graceful shutdown completed');
    process.exit(0);
  } catch (error) {
    logger.error('Error during graceful shutdown:', error);
    clearTimeout(forceShutdownTimeout);
    process.exit(1);
  }
};

// Handle shutdown signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle uncaught exceptions and unhandled promise rejections
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  // Attempt graceful shutdown for uncaught exceptions
  gracefulShutdown('UNCAUGHT_EXCEPTION');
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Promise Rejection:', reason);
  // Log but don't shut down for unhandled promise rejections
  // Just log as it's not always fatal and might be handled by error middleware
});

// Start the server
if (require.main === module) {
  startServer();
}

// Export for testing purposes
module.exports = { app, server, startServer };