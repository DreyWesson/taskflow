
/**
 * Models index module using factory pattern
 * Initializes Sequelize models and their associations
 */
const fs = require('fs');
const path = require('path');
const { Sequelize } = require('sequelize');
const basename = path.basename(__filename);
const environment = require('../config/environment');
const logger = require('../utils/logger');

// Get the database configuration for the current environment
const config = require('../config/config')[environment.NODE_ENV];

// Create Sequelize instance
const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    port: config.port,
    dialect: config.dialect,
    logging: config.logging,
    dialectOptions: config.dialectOptions,
    pool: {
      min: environment.DB_POOL_MIN,
      max: environment.DB_POOL_MAX,
      idle: environment.DB_POOL_IDLE
    }
  }
);

// Container for all models
const db = {};

// Automatically load all model files in this directory
fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    // Import model factory and initialize with sequelize instance
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

// Associate models if they have an associate method
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Add method to test database connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connection established successfully');
    return true;
  } catch (error) {
    logger.error('Unable to connect to the database', { error });
    throw error;
  }
};

// Add Sequelize and the connection to the db object
db.sequelize = sequelize;
db.Sequelize = Sequelize;
db.testConnection = testConnection;

module.exports = db;