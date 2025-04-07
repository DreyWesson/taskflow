const { Pool } = require('pg');
const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config');

// Create empty models as fallbacks for Redis-only mode
const createEmptyModels = () => {
  return {
    Event: { findByPk: async () => null, findOrCreate: async () => [null] },
    Guest: { findByPk: async () => null, findOrCreate: async () => [null] },
    QRCode: {
      findByPk: async () => null,
      findOne: async () => null,
      create: async () => null,
      count: async () => 0
    },
    CheckIn: {
      create: async () => null,
      count: async () => 0,
      findAll: async () => []
    },
    Location: {
      findOne: async () => null,
      findOrCreate: async () => [null]
    }
  };
};

// Initialize database with retry mechanism
async function initDatabase() {
  let retries = 5;
  
  while (retries > 0) {
    try {
      // Initialize Sequelize with PostgreSQL
      const sequelize = new Sequelize(
        config.DB_NAME || 'qrcode_db',
        config.DB_USER || 'postgres',
        config.DB_PASSWORD || 'postgres',
        {
          host: config.DB_HOST || 'localhost',
          port: config.DB_PORT || 5432,
          dialect: 'postgres',
          logging: config.NODE_ENV === 'development' ? console.log : false,
          pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000
          }
        }
      );
      
      // For raw queries when needed
      const pgPool = new Pool({
        user: config.DB_USER || 'postgres',
        host: config.DB_HOST || 'localhost',
        database: config.DB_NAME || 'qrcode_db',
        password: config.DB_PASSWORD || 'postgres',
        port: config.DB_PORT || 5432,
        max: 20,
        idleTimeoutMillis: 30000
      });

      // Define models
      // Event model
      const Event = sequelize.define('Event', {
        eventId: {
          type: DataTypes.STRING,
          primaryKey: true,
          allowNull: false
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false
        },
        coupleName: {
          type: DataTypes.STRING,
          allowNull: true
        },
        config: {
          type: DataTypes.JSONB, // Store event configuration as JSON
          defaultValue: {}
        },
        startDate: {
          type: DataTypes.DATE,
          allowNull: true
        },
        endDate: {
          type: DataTypes.DATE,
          allowNull: true
        },
        status: {
          type: DataTypes.STRING,
          defaultValue: 'active'
        }
      }, {
        timestamps: true
      });

      // Guest model
      const Guest = sequelize.define('Guest', {
        guestId: {
          type: DataTypes.STRING,
          primaryKey: true,
          allowNull: false
        },
        eventId: {
          type: DataTypes.STRING,
          allowNull: false
        },
        displayName: {
          type: DataTypes.STRING,
          allowNull: false
        },
        email: {
          type: DataTypes.STRING,
          allowNull: true
        },
        phone: {
          type: DataTypes.STRING,
          allowNull: true
        },
        metadata: {
          type: DataTypes.JSONB,
          defaultValue: {}
        }
      }, {
        timestamps: true
      });

      // QR Code model
      const QRCode = sequelize.define('QRCode', {
        qrId: {
          type: DataTypes.STRING,
          primaryKey: true,
          allowNull: false
        },
        eventId: {
          type: DataTypes.STRING,
          allowNull: false
        },
        guestId: {
          type: DataTypes.STRING,
          allowNull: true
        },
        qrType: {
          type: DataTypes.STRING,
          allowNull: true
        },
        isUniversal: {
          type: DataTypes.BOOLEAN,
          defaultValue: false
        },
        fallbackCode: {
          type: DataTypes.STRING,
          allowNull: true
        },
        status: {
          type: DataTypes.JSONB,
          defaultValue: {}
        },
        url: {
          type: DataTypes.STRING,
          allowNull: true
        },
        expiresAt: {
          type: DataTypes.DATE,
          allowNull: true
        }
      }, {
        timestamps: true,
        indexes: [
          {
            unique: true,
            fields: ['fallbackCode']
          }
        ]
      });

      // CheckIn model
      const CheckIn = sequelize.define('CheckIn', {
        id: {
          type: DataTypes.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true
        },
        eventId: {
          type: DataTypes.STRING,
          allowNull: false
        },
        guestId: {
          type: DataTypes.STRING,
          allowNull: true
        },
        qrId: {
          type: DataTypes.STRING,
          allowNull: true
        },
        locationId: {
          type: DataTypes.STRING,
          allowNull: true
        },
        action: {
          type: DataTypes.STRING,
          allowNull: false
        },
        metadata: {
          type: DataTypes.JSONB,
          defaultValue: {}
        },
        timestamp: {
          type: DataTypes.DATE,
          defaultValue: Sequelize.NOW
        }
      });

      // Location model
      const Location = sequelize.define('Location', {
        id: {
          type: DataTypes.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true
        },
        locationId: {
          type: DataTypes.STRING,
          allowNull: false
        },
        eventId: {
          type: DataTypes.STRING,
          allowNull: false
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false
        },
        description: {
          type: DataTypes.TEXT,
          allowNull: true
        },
        metadata: {
          type: DataTypes.JSONB,
          defaultValue: {}
        }
      }, {
        timestamps: true,
        indexes: [
          {
            unique: true,
            fields: ['locationId', 'eventId']
          }
        ]
      });

      // Define relationships
      Event.hasMany(Guest, { foreignKey: 'eventId' });
      Guest.belongsTo(Event, { foreignKey: 'eventId' });

      Event.hasMany(QRCode, { foreignKey: 'eventId' });
      QRCode.belongsTo(Event, { foreignKey: 'eventId' });

      Guest.hasMany(QRCode, { foreignKey: 'guestId' });
      QRCode.belongsTo(Guest, { foreignKey: 'guestId' });

      Event.hasMany(CheckIn, { foreignKey: 'eventId' });
      CheckIn.belongsTo(Event, { foreignKey: 'eventId' });

      Guest.hasMany(CheckIn, { foreignKey: 'guestId' });
      CheckIn.belongsTo(Guest, { foreignKey: 'guestId' });

      QRCode.hasMany(CheckIn, { foreignKey: 'qrId' });
      CheckIn.belongsTo(QRCode, { foreignKey: 'qrId' });

      Event.hasMany(Location, { foreignKey: 'eventId' });
      Location.belongsTo(Event, { foreignKey: 'eventId' });

      // Test the connection
      await sequelize.authenticate();
      console.info('PostgreSQL connection has been established successfully.');

      // Sync all models
      const forceSync = config.NODE_ENV === 'development' && process.env.DB_FORCE_SYNC === 'true';
      await sequelize.sync({ force: forceSync });
      console.info('Database & tables created!');

      return {
        sequelize,
        pgPool,
        models: {
          Event,
          Guest,
          QRCode,
          CheckIn,
          Location
        },
        Sequelize
      };
    } catch (error) {
      retries -= 1;
      console.error(`Failed to connect to database. Retries left: ${retries}`);
      
      if (retries === 0) {
        console.error('Unable to connect to the database after multiple attempts:', error);
        // Return a minimal object with mock models that won't crash the app
        return {
          sequelize: {
            transaction: async (callback) => {
              // Mock transaction that just calls the callback with null
              return callback ? await callback(null) : null;
            },
            authenticate: async () => { throw new Error('Database not available'); },
            query: async () => [[]]
          },
          pgPool: {
            query: async () => ({ rows: [] })
          },
          models: createEmptyModels(),
          Sequelize: {
            Op: {},
            QueryTypes: { SELECT: 'SELECT' },
            fn: () => {},
            col: () => {},
            literal: () => {}
          }
        };
      }
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}

module.exports = {
  initDatabase,
  // These will be populated by initDatabase
  sequelize: null,
  pgPool: null,
  models: createEmptyModels()
};