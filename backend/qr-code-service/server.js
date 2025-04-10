// const events = require("events");

// events.EventEmitter.defaultMaxListeners = 20;
// process.setMaxListeners(20);

// const express = require("express");
// const cors = require("cors");
// const helmet = require("helmet");
// const compression = require("compression");
// const morgan = require("morgan");
// const swaggerUi = require("swagger-ui-express");

// const logger = require("./utils/logger");
// const limiter = require("./middleware/rateLimiter");
// const swaggerSpec = require("./utils/swagger");
// const redisClient = require("./utils/redisClient");
// const {initDatabase} = require("./db");
// const fakeAuthMiddleware = require("./middleware/fakeAuth");
// const createQrRoutes = require("./routes/qrRoutes");
// const { errorHandler } = require("./middleware/errorMiddleware");
// const { getHealth } = require("./controllers/healthController");

// const app = express();

// app.use(cors());
// app.use(helmet());
// app.use(compression());
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(morgan("combined", { stream: { write: (message) => logger.info(message.trim()) } }));
// app.use("/api/v1/qr", limiter);
// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// async function initApp() {
//     try {
//         app.use((req, res, next) => {
//             req.redisClient = redisClient;
//             req.logger = logger;
//             next();
//         });

//         const db = await initDatabase();
//         app.use((req, res, next) => {
//             req.db = db;
//             next();
//         });

//         app.get("/health", getHealth);
//         app.use("/api/v1/qr", fakeAuthMiddleware, createQrRoutes(redisClient, db));
//         app.use(errorHandler);

//         const PORT = process.env.PORT || 5005;
//         app.listen(PORT, () => {
//             logger.info(`QR Code Service running on port ${PORT}`);
//         });
//     } catch (error) {
//         logger.error("Error initializing application:", error);
//         process.exit(1);
//     }
// }

// initApp();

// module.exports = app;

const events = require("events");
const http = require('http');

// Increase event listener limits
events.EventEmitter.defaultMaxListeners = 20;
process.setMaxListeners(20);

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");
const swaggerUi = require("swagger-ui-express");

const logger = require("./utils/logger");
const limiter = require("./middleware/rateLimiter");
const swaggerSpec = require("./utils/swagger");
const redisClient = require("./utils/redisClient");
const { initDatabase } = require("./db");
const fakeAuthMiddleware = require("./middleware/fakeAuth");
const createQrRoutes = require("./routes/qrRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");
const { getHealth } = require("./controllers/healthController");

// Graceful shutdown function
function gracefulShutdown(server, signal) {
  logger.info(`Received ${signal}. Starting graceful shutdown...`);
  
  server.close(() => {
    logger.info('HTTP server closed.');
    
    // Close Redis connection
    redisClient.quit().then(() => {
      logger.info('Redis client disconnected.');
      
      // Exit process
      process.exit(0);
    }).catch((err) => {
      logger.error('Error closing Redis connection:', err);
      process.exit(1);
    });
  });

  // Force close server after 10 seconds
  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
}

async function initApp() {
  const app = express();

  // Standard middleware
  app.use(cors());
  app.use(helmet());
  app.use(compression());
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use(morgan("combined", { 
    stream: { 
      write: (message) => logger.info(message.trim()) 
    } 
  }));
  app.use("/api/v1/qr", limiter);
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  try {
    // Attach Redis and logger to request
    app.use((req, res, next) => {
      req.redisClient = redisClient;
      req.logger = logger;
      next();
    });

    // Initialize database
    const db = await initDatabase();
    app.use((req, res, next) => {
      req.db = db;
      next();
    });

    // Routes
    app.get("/health", getHealth);
    app.use("/api/v1/qr", fakeAuthMiddleware, createQrRoutes(redisClient, db));

    // Error handling middleware
    app.use(errorHandler);

    // Create HTTP server
    const server = http.createServer(app);
    const PORT = process.env.PORT || 5005;

    // Start server
    server.listen(PORT, () => {
      logger.info(`QR Code Service running on port ${PORT}`);
    });

    // Handle server errors
    server.on('error', (error) => {
      logger.error('Server error:', error);
      
      // Handle specific listening errors
      if (error.syscall !== 'listen') {
        throw error;
      }

      switch (error.code) {
        case 'EACCES':
          logger.error(`Port ${PORT} requires elevated privileges`);
          process.exit(1);
          break;
        case 'EADDRINUSE':
          logger.error(`Port ${PORT} is already in use`);
          process.exit(1);
          break;
        default:
          throw error;
      }
    });

    // Graceful shutdown handlers
    process.on('SIGTERM', () => gracefulShutdown(server, 'SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown(server, 'SIGINT'));

    // Catch unhandled promise rejections
    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
      // Application specific logging, throwing an error, or other logic here
    });

    // Catch uncaught exceptions
    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception:', error);
      
      // Attempt to shut down gracefully
      gracefulShutdown(server, 'uncaughtException');
    });

    return server;
  } catch (error) {
    logger.error("Error initializing application:", error);
    process.exit(1);
  }
}

// Initialize the app
const appPromise = initApp();

module.exports = appPromise;