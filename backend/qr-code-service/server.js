// const events = require("events");

// // Fix the MaxListenersExceededWarning
// events.EventEmitter.defaultMaxListeners = 20;
// process.setMaxListeners(20);

// const express = require("express");
// const cors = require("cors");
// const helmet = require("helmet");
// const rateLimit = require("express-rate-limit");
// const compression = require("compression");
// const swaggerJsdoc = require("swagger-jsdoc");
// const swaggerUi = require("swagger-ui-express");
// const winston = require("winston");
// const morgan = require("morgan");
// const Redis = require("ioredis");
// const config = require("./config");
// const { initDatabase } = require("./db");
// const createQrRoutes = require("./routes/qrRoutes");
// const { errorHandler } = require("./middleware/errorMiddleware");
// const { getHealth } = require("./controllers/healthController");

// // Initialize logger
// const logger = winston.createLogger({
//   level: config.LOG_LEVEL || "info",
//   format: winston.format.combine(
//     winston.format.timestamp(),
//     winston.format.json()
//   ),
//   defaultMeta: { service: "qr-code-service" },
//   transports: [
//     new winston.transports.Console({
//       format: winston.format.combine(
//         winston.format.colorize(),
//         winston.format.simple()
//       ),
//     }),
//     new winston.transports.File({ filename: "error.log", level: "error" }),
//     new winston.transports.File({ filename: "combined.log" }),
//   ],
// });

// // Initialize Express app
// const app = express();

// // Set up rate limiting
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100, // limit each IP to 100 requests per windowMs
//   standardHeaders: true,
//   legacyHeaders: false,
// });

// // Swagger definition
// const swaggerOptions = {
//   definition: {
//     openapi: "3.0.0",
//     info: {
//       title: "QR Code Service API",
//       version: "1.0.0",
//       description:
//         "API for generating and validating QR codes for event management",
//       contact: {
//         name: "API Support",
//         email: "support@example.com",
//       },
//     },
//     servers: [
//       {
//         url: `http://localhost:${config.PORT}`,
//         description: "Development server",
//       },
//       {
//         url: "https://api.example.com/qr-service",
//         description: "Production server",
//       },
//     ],
//     components: {
//       securitySchemes: {
//         bearerAuth: {
//           type: "http",
//           scheme: "bearer",
//           bearerFormat: "JWT",
//         },
//       },
//     },
//     security: [
//       {
//         bearerAuth: [],
//       },
//     ],
//   },
//   apis: [
//     "./routes/*.js",
//     "./models/*.js",
//     "./controllers/*.js",
//     "./docs/swagger-docs.js",
//   ],
// };

// const swaggerSpec = swaggerJsdoc(swaggerOptions);

// // Middleware
// app.use(cors());
// app.use(helmet());
// app.use(compression());
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(
//   morgan("combined", {
//     stream: { write: (message) => logger.info(message.trim()) },
//   })
// );
// app.use("/api/v1/qr", limiter);

// // TEMPORARY FAKE AUTH MIDDLEWARE
// function fakeAuthMiddleware(req, res, next) {
//   // Simulate a decoded user object (you can customize this)
//   req.user = {
//     id: "fake-user-id",
//     email: "fakeuser@example.com",
//     role: "admin",
//   };
//   // Continue to the next middleware or route
//   next();
// }

// // Health check endpoint (no auth required)
// app.get("/health", getHealth);

// // API docs
// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// // In your initApp function
// async function initApp() {
//   try {
//     // Initialize Redis
//     const redisClient = new Redis({
//       host: config.REDIS_HOST || "localhost",
//       port: config.REDIS_PORT || 6379,
//       password: config.REDIS_PASSWORD || undefined,
//       // Set retry strategy to handle reconnection
//       retryStrategy: (times) => {
//         const delay = Math.min(times * 50, 2000);
//         return delay;
//       },
//     });

//     // Log Redis connection status
//     redisClient.on("connect", () => {
//       logger.info("Redis client connected");
//     });

//     redisClient.on("error", (err) => {
//       logger.error("Redis connection error:", err);
//     });

//     // Make Redis client available to routes
//     app.use((req, res, next) => {
//       req.redisClient = redisClient;
//       req.logger = logger;
//       next();
//     });

//     // Try to initialize PostgreSQL database
//     let db = null;
//     try {
//       db = await initDatabase();
//       logger.info("PostgreSQL database initialized");
//     } catch (dbError) {
//       logger.error(`Failed to connect to PostgreSQL: ${dbError.message}`);
//       logger.warn(
//         "Starting app with limited functionality (PostgreSQL unavailable)"
//       );
//       db = {
//         sequelize: {
//           transaction: async (fn) => (fn ? await fn(null) : null),
//           query: async () => [[]],
//         },
//         models: {
//           Event: {
//             findByPk: async () => null,
//             findOrCreate: async () => [null],
//           },
//           Guest: {
//             findByPk: async () => null,
//             findOrCreate: async () => [null],
//           },
//           QRCode: {
//             findByPk: async () => null,
//             findOne: async () => null,
//             create: async () => null,
//             count: async () => 0,
//           },
//           CheckIn: {
//             create: async () => null,
//             count: async () => 0,
//             findAll: async () => [],
//           },
//           Location: {
//             findOne: async () => null,
//             findOrCreate: async () => [null],
//           },
//         },
//         Sequelize: {
//           Op: {},
//           QueryTypes: { SELECT: "SELECT" },
//           fn: () => {},
//           col: () => {},
//           literal: () => {},
//         },
//       };
//     }

//     // Make database models available to routes
//     app.use((req, res, next) => {
//       req.db = db;
//       next();
//     });

//     // Set up routes with both Redis and PostgreSQL
//     app.use("/api/v1/qr", fakeAuthMiddleware, createQrRoutes(redisClient, db));

//     // Error handling middleware
//     app.use(errorHandler);

//     // Start the server
//     const PORT = config.PORT || 5005;
//     app.listen(PORT, () => {
//       logger.info(
//         `QR Code Service running on port ${PORT}${
//           !db ? " (Redis-only mode)" : ""
//         }`
//       );
//     });
//   } catch (error) {
//     logger.error("Error initializing application:", error);
//     process.exit(1);
//   }
// }

// // Start the application
// initApp();

// module.exports = app;
const events = require("events");

// Fix the MaxListenersExceededWarning
events.EventEmitter.defaultMaxListeners = 20;
process.setMaxListeners(20);

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const compression = require("compression");
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const winston = require("winston");
const morgan = require("morgan");
const Redis = require("ioredis");
const config = require("./config");
const { initDatabase } = require("./db");
const createQrRoutes = require("./routes/qrRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");
const { getHealth } = require("./controllers/healthController");

// Initialize logger
const logger = winston.createLogger({
  level: config.LOG_LEVEL || "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  defaultMeta: { service: "qr-code-service" },
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
    new winston.transports.File({ filename: "error.log", level: "error" }),
    new winston.transports.File({ filename: "combined.log" }),
  ],
});

// Initialize Express app
const app = express();

// Set up rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});

// Swagger definition
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "QR Code Service API",
      version: "1.0.0",
      description:
        "API for generating and validating QR codes for event management",
      contact: {
        name: "API Support",
        email: "support@example.com",
      },
    },
    servers: [
      {
        url: `http://localhost:${config.PORT}`,
        description: "Development server",
      },
      {
        url: "https://api.example.com/qr-service",
        description: "Production server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: [
    "./routes/*.js",
    "./models/*.js",
    "./controllers/*.js",
    "./docs/swagger-docs.js",
  ],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Standard middleware
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  morgan("combined", {
    stream: { write: (message) => logger.info(message.trim()) },
  })
);
app.use("/api/v1/qr", limiter);

// API docs (can be before or after Redis/DB initialization)
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// TEMPORARY FAKE AUTH MIDDLEWARE
function fakeAuthMiddleware(req, res, next) {
  // Simulate a decoded user object (you can customize this)
  req.user = {
    id: "fake-user-id",
    email: "fakeuser@example.com",
    role: "admin",
  };
  // Continue to the next middleware or route
  next();
}

// In your initApp function
async function initApp() {
  try {
    // Initialize Redis
    const redisClient = new Redis({
      host: config.REDIS_HOST || "localhost",
      port: config.REDIS_PORT || 6379,
      password: config.REDIS_PASSWORD || undefined,
      // Set retry strategy to handle reconnection
      retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
      },
    });

    // Log Redis connection status
    redisClient.on("connect", () => {
      logger.info("Redis client connected");
    });

    redisClient.on("error", (err) => {
      logger.error("Redis connection error:", err);
    });

    // Make Redis client available to routes
    app.use((req, res, next) => {
      req.redisClient = redisClient;
      req.logger = logger;
      next();
    });

    // Try to initialize PostgreSQL database
    let db = null;
    try {
      db = await initDatabase();
      logger.info("PostgreSQL database initialized");
    } catch (dbError) {
      logger.error(`Failed to connect to PostgreSQL: ${dbError.message}`);
      logger.warn(
        "Starting app with limited functionality (PostgreSQL unavailable)"
      );
      db = {
        sequelize: {
          transaction: async (fn) => (fn ? await fn(null) : null),
          query: async () => [[]],
        },
        models: {
          Event: {
            findByPk: async () => null,
            findOrCreate: async () => [null],
          },
          Guest: {
            findByPk: async () => null,
            findOrCreate: async () => [null],
          },
          QRCode: {
            findByPk: async () => null,
            findOne: async () => null,
            create: async () => null,
            count: async () => 0,
          },
          CheckIn: {
            create: async () => null,
            count: async () => 0,
            findAll: async () => [],
          },
          Location: {
            findOne: async () => null,
            findOrCreate: async () => [null],
          },
        },
        Sequelize: {
          Op: {},
          QueryTypes: { SELECT: "SELECT" },
          fn: () => {},
          col: () => {},
          literal: () => {},
        },
      };
    }

    // Make database models available to routes
    app.use((req, res, next) => {
      req.db = db;
      next();
    });

    // IMPORTANT: Health check endpoint AFTER Redis and DB are attached to the request
    app.get("/health", getHealth);

    // Set up routes with both Redis and PostgreSQL
    app.use("/api/v1/qr", fakeAuthMiddleware, createQrRoutes(redisClient, db));

    // Error handling middleware
    app.use(errorHandler);

    // Start the server
    const PORT = config.PORT || 5005;
    app.listen(PORT, () => {
      logger.info(
        `QR Code Service running on port ${PORT}${
          !db ? " (Redis-only mode)" : ""
        }`
      );
    });
  } catch (error) {
    logger.error("Error initializing application:", error);
    process.exit(1);
  }
}

// Start the application
initApp();

module.exports = app;