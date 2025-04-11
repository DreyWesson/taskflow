// /**
//  * Database configuration module
//  * Configures Sequelize ORM with PostgreSQL
//  */
// const { Sequelize } = require('sequelize');
// const env = require('./environment');
// const logger = require('../utils/logger');
// const { DatabaseError } = require('../errors');

// /**
//  * Create database configuration for different environments
//  */
// const config = {
//   development: {
//     host: env.DB_HOST,
//     port: env.DB_PORT,
//     database: env.DB_NAME,
//     username: env.DB_USER,
//     password: env.DB_PASSWORD,
//     dialect: 'postgres',
//     logging: (msg) => logger.debug(msg),
//     pool: {
//       min: env.DB_POOL_MIN,
//       max: env.DB_POOL_MAX,
//       idle: env.DB_POOL_IDLE,
//     },
//     define: {
//       timestamps: true,
//       paranoid: true, // Enable soft deletion
//       underscored: true,
//     },
//   },
//   test: {
//     host: env.DB_HOST,
//     port: env.DB_PORT,
//     database: `${env.DB_NAME}_test`,
//     username: env.DB_USER,
//     password: env.DB_PASSWORD,
//     dialect: 'postgres',
//     logging: false,
//     pool: {
//       min: 0,
//       max: 5,
//       idle: 10000,
//     },
//     define: {
//       timestamps: true,
//       paranoid: true,
//       underscored: true,
//     },
//   },
//   production: {
//     host: env.DB_HOST,
//     port: env.DB_PORT,
//     database: env.DB_NAME,
//     username: env.DB_USER,
//     password: env.DB_PASSWORD,
//     dialect: 'postgres',
//     logging: false,
//     pool: {
//       min: env.DB_POOL_MIN,
//       max: env.DB_POOL_MAX,
//       idle: env.DB_POOL_IDLE,
//       acquire: 60000,
//     },
//     define: {
//       timestamps: true,
//       paranoid: true,
//       underscored: true,
//     },
//     dialectOptions: {
//       ssl: {
//         require: true,
//         rejectUnauthorized: false,
//       },
//     },
//   },
// };

// /**
//  * Create Sequelize instance with appropriate configuration
//  */
// const sequelize = new Sequelize(
//   config[env.NODE_ENV],
// );

// /**
//  * Test database connection
//  * @returns {Promise<void>}
//  */
// async function testConnection() {
//   try {
//     await sequelize.authenticate();
//     logger.info('Database connection established successfully');
//   } catch (error) {
//     logger.error('Unable to connect to the database', { error });
//     throw new DatabaseError('Unable to connect to the database', error);
//   }
// }

// module.exports = {
//   sequelize,
//   testConnection,
//   config,
// };

/**
 * Database configuration module
 * Configures Sequelize ORM with PostgreSQL
 */
const { Sequelize } = require('sequelize');
const env = require('./environment');
const logger = require('../utils/logger');
const { DatabaseError } = require('../errors');

/**
 * Create database configuration for different environments
 */
const config = {
  development: {
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    dialect: 'postgres',
    logging: (msg) => logger.debug(msg),
    pool: {
      min: env.DB_POOL_MIN,
      max: env.DB_POOL_MAX,
      idle: env.DB_POOL_IDLE,
    },
    define: {
      timestamps: true,
      paranoid: true, // Enable soft deletion
      underscored: true,
    },
  },
  test: {
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: `${env.DB_NAME}_test`,
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    dialect: 'postgres',
    logging: false,
    pool: {
      min: 0,
      max: 5,
      idle: 10000,
    },
    define: {
      timestamps: true,
      paranoid: true,
      underscored: true,
    },
  },
  production: {
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    dialect: 'postgres',
    logging: false,
    pool: {
      min: env.DB_POOL_MIN,
      max: env.DB_POOL_MAX,
      idle: env.DB_POOL_IDLE,
      acquire: 60000,
    },
    define: {
      timestamps: true,
      paranoid: true,
      underscored: true,
    },
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  },
};

/**
 * Create Sequelize instance with appropriate configuration
 */
const sequelize = new Sequelize(
  config[env.NODE_ENV].database,
  config[env.NODE_ENV].username,
  config[env.NODE_ENV].password,
  config[env.NODE_ENV]
);

/**
 * Test database connection
 * @returns {Promise<void>}
 */
async function testConnection() {
  try {
    await sequelize.authenticate();
    logger.info('Database connection established successfully');
  } catch (error) {
    logger.error('Unable to connect to the database', { error });
    throw new DatabaseError('Unable to connect to the database', error);
  }
}

// This format is required for Sequelize CLI
module.exports = config;

// These exports are for your application
module.exports.sequelize = sequelize;
module.exports.testConnection = testConnection;