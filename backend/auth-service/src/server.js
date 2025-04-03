const app = require('./app');
const config = require('./config');
const db = require('./db/postgres');
const redisClient = require('./db/redis.js');
const Token = require('./models/Token');
const roleService = require('./services/role');

// Graceful shutdown function
let isShuttingDown = false;
let tokenCleanupInterval = null;
const shutdownGracefully = async (server, exitCode = 0) => {
  if (isShuttingDown) return;
  isShuttingDown = true;
  
  console.log('Shutting down gracefully...');
  
  // Close server first to stop accepting new connections
  if (server) {
    console.log('Closing HTTP server...');
    server.close(() => {
      console.log('HTTP server closed');
    });
  }
  
  // Clear any scheduled intervals
  if (tokenCleanupInterval) {
    clearInterval(tokenCleanupInterval);
    console.log('Cleared token cleanup interval');
  }
  
  try {
    // Close database connections
    console.log('Closing database connections...');
    
    // Close PostgreSQL connection
    await db.close();
    console.log('PostgreSQL connection closed');
    
    // Close Redis connection if available
    if (redisClient && redisClient.isReady) {
      await redisClient.quit();
      console.log('Redis connection closed');
    }
  } catch (err) {
    console.error('Error closing database connections:', err);
  }
  
  // Wait for a configurable amount of time to allow cleanup to complete
  const shutdownTimeout = config.SHUTDOWN_TIMEOUT || 2000; // Default to 2 seconds if not configured
  setTimeout(() => {
    console.log('Exiting process');
    process.exit(exitCode);
  }, shutdownTimeout);
};

// Uncaught exception handler - for synchronous errors
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! 💥');
  console.error(err.name, err.message);
  console.error(err.stack);
  
  // Use the graceful shutdown function instead of exiting immediately
  shutdownGracefully(null, 1);
});

// Database connection
const connectDB = async () => {
  try {
    // Connect to PostgreSQL
    await db.connect();
    console.log('Connected to PostgreSQL database');
    
    // Initialize roles and permissions
    await roleService.initializeRoles();
    console.log('Roles and permissions initialized');
    
    // Connect to Redis if configured
    if (config.REDIS_ENABLED) {
      await redisClient.connect();
      console.log('Connected to Redis');
      
      // Test Redis connection
      await redisClient.ping();
      console.log('Redis connection verified');
    }
    
    // Schedule regular cleanup of expired tokens
    const ONE_DAY = 24 * 60 * 60 * 1000;
    tokenCleanupInterval = setInterval(async () => {
      if (isShuttingDown) {
        clearInterval(tokenCleanupInterval);
        return;
      }
      
      try {
        const deletedCount = await Token.cleanupExpiredTokens();
        if (deletedCount > 0) {
          console.log(`Cleaned up ${deletedCount} expired tokens`);
        }
      } catch (error) {
        console.error('Error cleaning up expired tokens:', error);
      }
    }, ONE_DAY); // Run once per day
    
    // Also run the cleanup immediately at startup
    await Token.cleanupExpiredTokens();
    
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error; // Let the start server function handle this
  }
};

// Health check endpoint
const setupHealthChecks = (app) => {
  app.get('/health', (req, res) => {
    const health = {
      uptime: process.uptime(),
      timestamp: Date.now(),
      status: 'UP'
    };
    
    // Check database connections
    if (!db.isConnected()) {
      health.status = 'DOWN';
      health.postgres = 'DISCONNECTED';
    }
    
    if (config.REDIS_ENABLED && (!redisClient || !redisClient.isReady)) {
      health.status = 'DOWN';
      health.redis = 'DISCONNECTED';
    }
    
    // Return appropriate status code based on health status
    const statusCode = health.status === 'UP' ? 200 : 503;
    return res.status(statusCode).json(health);
  });
  
  // Readiness endpoint - useful for container orchestration
  app.get('/ready', (req, res) => {
    if (db.isConnected() && (!config.REDIS_ENABLED || redisClient.isReady)) {
      return res.status(200).json({ status: 'READY' });
    }
    return res.status(503).json({ status: 'NOT_READY' });
  });
};

// Start server
const startServer = async () => {
  let server;
  
  try {
    // Connect to database
    await connectDB();
    
    // Setup health check endpoints
    setupHealthChecks(app);
    
    // Start server
    server = app.listen(config.PORT, () => {
      console.log(`Server running in ${config.NODE_ENV} mode on port ${config.PORT}`);
    });
    
    // Handle unhandled rejections - for async errors
    process.on('unhandledRejection', (err) => {
      console.error('UNHANDLED REJECTION! 💥');
      console.error(err.name, err.message);
      console.error(err.stack);
      
      shutdownGracefully(server, 1);
    });
    
    // Handle SIGTERM
    process.on('SIGTERM', () => {
      console.log('👋 SIGTERM RECEIVED.');
      shutdownGracefully(server);
    });
    
    // Handle SIGINT (Ctrl+C)
    process.on('SIGINT', () => {
      console.log('👋 SIGINT RECEIVED.');
      shutdownGracefully(server);
    });
    
    return server;
  } catch (error) {
    console.error('Server startup failed:', error);
    
    // If we couldn't even start the server, exit after attempting cleanup
    shutdownGracefully(server, 1);
  }
};

// You'll need to add this method to your PostgreSQL db module
// db.isConnected = () => {
//   return db.client && db.client.connected;
// };

// Start the server
startServer();