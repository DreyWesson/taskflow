/**
 * Server entry point
 */
const app = require('./app');
const { environment } = require('./config');
const { database } = require('./config');
const logger = require('./utils/logger');

/**
 * Start the Express server
 */
async function startServer() {
  try {
    // Validate environment variables
    environment.validateEnvironment();
    
    // Test database connection
    await database.testConnection();
    
    // Start server
    const server = app.listen(environment.PORT, () => {
      logger.info(`Server started on port ${environment.PORT} in ${environment.NODE_ENV} mode`);
    });
    
    // Handle graceful shutdown
    setupGracefulShutdown(server);
    
    return server;
  } catch (error) {
    logger.error('Failed to start server', { error });
    process.exit(1);
  }
}

/**
 * Setup graceful shutdown handlers
 * @param {http.Server} server - HTTP server instance
 */
function setupGracefulShutdown(server) {
  // Handle SIGTERM (e.g., Kubernetes stop signal)
  process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down gracefully');
    gracefulShutdown(server);
  });
  
  // Handle SIGINT (e.g., Ctrl+C)
  process.on('SIGINT', () => {
    logger.info('SIGINT received, shutting down gracefully');
    gracefulShutdown(server);
  });
}

/**
 * Perform graceful shutdown
 * @param {http.Server} server - HTTP server instance
 */
function gracefulShutdown(server) {
  server.close((err) => {
    if (err) {
      logger.error('Error during server close', { error: err });
      process.exit(1);
    }
    
    logger.info('Server closed, closing database connections');
    
    // Close database connections
    database.sequelize.close()
      .then(() => {
        logger.info('Database connections closed, exiting process');
        process.exit(0);
      })
      .catch((error) => {
        logger.error('Error closing database connections', { error });
        process.exit(1);
      });
  });
  
  // Force close if graceful shutdown takes too long
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 30000);
}

// Start the server if this file is run directly
if (require.main === module) {
  startServer();
}

module.exports = { startServer };