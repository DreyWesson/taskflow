/**
 * PostgreSQL database connection and utility methods
 * Handles connection pooling, retries, and query abstractions
 */

const { Pool } = require('pg');
const config = require('../config');
const logger = console; // TODO: Replace with actual logger when implemented

// Maximum number of retry attempts for db connection
const MAX_RETRY_ATTEMPTS = 5;
// Delay between retry attempts in ms (with exponential backoff)
const RETRY_DELAY_BASE = 1000;

// Connection state tracking
let isConnected = false;
let connectionAttempts = 0;
let pool = null;

/**
 * Create a new database connection pool
 * @returns {Pool} Postgres connection pool
 */
const createPool = () => {
  const pgConfig = config.postgres.connectionString
    ? { connectionString: config.postgres.connectionString }
    : {
        host: config.postgres.host,
        port: config.postgres.port,
        database: config.postgres.database,
        user: config.postgres.user,
        password: config.postgres.password,
        ssl: config.postgres.ssl ? { rejectUnauthorized: false } : false,
        max: config.postgres.maxPoolSize,
        idleTimeoutMillis: config.postgres.idleTimeoutMs,
        connectionTimeoutMillis: config.postgres.connectionTimeoutMs
      };

  return new Pool(pgConfig);
};

/**
 * Initialize the database connection with retry logic
 * @returns {Promise<Pool>} Connected PostgreSQL pool
 */
const initialize = async () => {
  if (pool) {
    return pool; // Return existing pool if already initialized
  }

  pool = createPool();

  // Set up event listeners
  pool.on('error', (err) => {
    logger.error('Unexpected error on idle PostgreSQL client', err);
    isConnected = false;
  });

  // Attempt to connect
  return connectWithRetry();
};

/**
 * Connect to the database with retry logic
 * @returns {Promise<Pool>} Connected PostgreSQL pool
 */
const connectWithRetry = async () => {
  connectionAttempts++;
  const retryDelay = RETRY_DELAY_BASE * Math.pow(2, connectionAttempts - 1);
  
  try {
    // Test the connection by trying to acquire a client
    const client = await pool.connect();
    await client.query('SELECT 1'); // Simple query to verify connection
    client.release();
    
    logger.info('Successfully connected to PostgreSQL database');
    isConnected = true;
    connectionAttempts = 0;
    return pool;
  } catch (error) {
    isConnected = false;
    
    if (connectionAttempts < MAX_RETRY_ATTEMPTS) {
      logger.warn(
        `Failed to connect to PostgreSQL (attempt ${connectionAttempts}/${MAX_RETRY_ATTEMPTS}). ` +
        `Retrying in ${retryDelay}ms...`
      );
      
      // Wait and retry
      await new Promise(resolve => setTimeout(resolve, retryDelay));
      return connectWithRetry();
    }
    
    logger.error('Max PostgreSQL connection attempts reached. Giving up.', error);
    throw new Error(`Could not connect to PostgreSQL after ${MAX_RETRY_ATTEMPTS} attempts: ${error.message}`);
  }
};

/**
 * Execute a query on the database
 * @param {string} text - SQL query text
 * @param {Array} params - Query parameters
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} Query result
 */
const query = async (text, params = [], options = {}) => {
  if (!isConnected) {
    await connectWithRetry();
  }

  const client = options.client || pool;
  const start = Date.now();
  
  try {
    const result = await client.query(text, params);
    
    // Log query execution time if debug is enabled
    if (config.server.isDevelopment) {
      const duration = Date.now() - start;
      logger.debug(
        `Executed query: ${text} ${params ? JSON.stringify(params) : ''} (${duration}ms)`
      );
    }
    
    return result;
  } catch (error) {
    logger.error(`Query error: ${error.message}`, {
      query: text,
      params: params,
      error: error.stack
    });
    throw error;
  }
};

/**
 * Execute an SQL query and return the first row
 * @param {string} text - SQL query text
 * @param {Array} params - Query parameters
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} First row of the query result or null
 */
const queryOne = async (text, params = [], options = {}) => {
  const result = await query(text, params, options);
  return result.rows.length > 0 ? result.rows[0] : null;
};

/**
 * Execute a query and return all rows
 * @param {string} text - SQL query text
 * @param {Array} params - Query parameters
 * @param {Object} options - Additional options
 * @returns {Promise<Array>} All rows from the query result
 */
const queryMany = async (text, params = [], options = {}) => {
  const result = await query(text, params, options);
  return result.rows;
};

/**
 * Start a transaction and execute a callback within it
 * @param {Function} callback - Function to execute within the transaction
 * @returns {Promise<any>} Result of the callback
 */
const transaction = async (callback) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Call the callback with the client
    const result = await callback({
      query: (text, params) => query(text, params, { client }),
      queryOne: (text, params) => queryOne(text, params, { client }),
      queryMany: (text, params) => queryMany(text, params, { client })
    });
    
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

/**
 * Batch insert multiple rows into a table
 * @param {string} table - Table name
 * @param {Array} columns - Column names
 * @param {Array<Array>} values - Array of value arrays
 * @param {Object} options - Options (e.g. client for transaction)
 * @returns {Promise<Object>} Query result
 */
const batchInsert = async (table, columns, values, options = {}) => {
  if (!values.length) return { rows: [] };
  
  // Generate placeholders for prepared statement
  const placeholders = values.map((row, rowIndex) => 
    `(${row.map((_, colIndex) => `$${rowIndex * columns.length + colIndex + 1}`).join(', ')})`
  ).join(', ');
  
  // Flatten all values into a single array
  const flatValues = values.reduce((acc, row) => [...acc, ...row], []);
  
  const query = `
    INSERT INTO ${table} (${columns.join(', ')})
    VALUES ${placeholders}
    RETURNING *
  `;
  
  return await query(query, flatValues, options);
};

/**
 * Check if the database connection is healthy
 * @returns {Promise<boolean>} True if connection is healthy
 */
const healthCheck = async () => {
  try {
    await query('SELECT 1');
    return true;
  } catch (error) {
    logger.error('Database health check failed', error);
    return false;
  }
};

/**
 * Close the database connection pool
 * @returns {Promise<void>}
 */
const close = async () => {
  if (pool) {
    logger.info('Closing PostgreSQL connection pool');
    await pool.end();
    pool = null;
    isConnected = false;
  }
};

module.exports = {
  initialize,
  query,
  queryOne,
  queryMany,
  transaction,
  batchInsert,
  healthCheck,
  close,
  get isConnected() {
    return isConnected;
  }
};