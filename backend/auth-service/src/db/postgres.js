const { Pool } = require('pg');
const config = require('../config');

// Create connection pool with proper configuration
const pool = new Pool({
  host: config.DB_HOST,
  port: config.DB_PORT,
  database: config.DB_NAME,
  user: config.DB_USER,
  password: config.DB_PASSWORD,
  ssl: config.NODE_ENV === 'production',
  min: config.DB_POOL_MIN,
  max: config.DB_POOL_MAX,
  idleTimeoutMillis: config.DB_IDLE_TIMEOUT,
  connectionTimeoutMillis: config.DB_TIMEOUT || 10000 // 10 seconds default or from config
});

// Track connection state
let isConnected = false;
let connectionAttempts = 0;
let lastError = null;

// Handle pool errors
pool.on('error', (err) => {
  isConnected = false;
  lastError = err;
  console.error('Unexpected error on idle database client', err);
  // Don't crash the app, but log the error
});

// Track when new clients connect
pool.on('connect', (client) => {
  isConnected = true;
  client.on('error', (err) => {
    console.error('Database client error:', err);
  });
});

/**
 * Database connection and query utilities
 */
const db = {
  pool, // Expose pool for direct access if needed
  
  /**
   * Connect to database with retry logic
   * @returns {Promise<void>}
   */
  async connect() {
    connectionAttempts = 0;
    lastError = null;
    const maxRetries = config.DB_RETRY_ATTEMPTS || 5;
    const retryDelay = config.DB_RETRY_DELAY || 1000;
    
    while (connectionAttempts <= maxRetries) {
      try {
        // Test connection
        const client = await pool.connect();
        console.log('PostgreSQL connection successful');
        isConnected = true;
        connectionAttempts = 0;
        client.release();
        
        // Initialize database schema if needed
        await this.initSchema();
        return;
      } catch (error) {
        connectionAttempts++;
        lastError = error;
        console.error(`PostgreSQL connection attempt ${connectionAttempts} failed:`, error.message);
        
        if (connectionAttempts >= maxRetries) {
          isConnected = false;
          console.error(`Max connection attempts (${maxRetries}) reached. Giving up.`);
          throw new Error(`Failed to connect to database after ${maxRetries} attempts: ${error.message}`);
        }
        
        // Wait before retrying
        const delay = Math.min(retryDelay * Math.pow(2, connectionAttempts - 1), 30000);
        console.log(`Retrying database connection in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  },
  
  /**
   * Check if database is connected
   * @returns {boolean} Connection status
   */
  isConnected() {
    return isConnected && pool && pool.totalCount > 0;
  },
  
  /**
   * Get database connection status details for health checks
   * @returns {Object} Status information
   */
  getStatus() {
    return {
      connected: this.isConnected(),
      totalConnections: pool ? pool.totalCount : 0,
      idleConnections: pool ? pool.idleCount : 0,
      waitingClients: pool ? pool.waitingCount : 0,
      connectionAttempts,
      lastError: lastError ? {
        message: lastError.message,
        code: lastError.code,
        time: new Date().toISOString()
      } : null
    };
  },
  
  /**
   * Execute a query with timeout
   * @param {string} text - SQL query text
   * @param {Array} params - Query parameters
   * @param {number} timeout - Query timeout in milliseconds
   * @returns {Promise<Object>} Query result
   */
  async query(text, params, timeout = config.DB_QUERY_TIMEOUT || 30000) {
    const start = Date.now();
    let client;
    let timeoutId;
    
    // Create a promise that rejects after timeout
    const timeoutPromise = new Promise((_, reject) => {
      timeoutId = setTimeout(() => {
        reject(new Error(`Query timed out after ${timeout}ms: ${text}`));
      }, timeout);
    });
    
    try {
      client = await pool.connect();
      
      // Race the query against timeout
      const result = await Promise.race([
        client.query(text, params),
        timeoutPromise
      ]);
      
      const duration = Date.now() - start;
      
      if (config.NODE_ENV === 'development') {
        console.log('Executed query', { text, duration, rows: result.rowCount });
      }
      
      return result;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    } finally {
      // Clear timeout to prevent memory leaks
      if (timeoutId) clearTimeout(timeoutId);
      
      // Always release the client
      if (client) client.release();
    }
  },
  
  /**
   * Execute a transaction with timeout
   * @param {Function} callback - Transaction callback function
   * @param {number} timeout - Transaction timeout in milliseconds
   * @returns {Promise<*>} Transaction result
   */
  async transaction(callback, timeout = config.DB_TRANSACTION_TIMEOUT || 60000) {
    const client = await pool.connect();
    let timeoutId;
    
    // Create a promise that rejects after timeout
    const timeoutPromise = new Promise((_, reject) => {
      timeoutId = setTimeout(() => {
        reject(new Error(`Transaction timed out after ${timeout}ms`));
      }, timeout);
    });
    
    try {
      await client.query('BEGIN');
      
      // Race the transaction against timeout
      const result = await Promise.race([
        callback(client),
        timeoutPromise
      ]);
      
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      // Clear timeout to prevent memory leaks
      if (timeoutId) clearTimeout(timeoutId);
      
      // Always release the client
      client.release();
    }
  },
  
  /**
   * Initialize database schema
   * @returns {Promise<void>}
   */
  async initSchema() {
    // Check if tables exist
    const tableCheck = await this.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'users'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      console.log('Database schema already exists');
      return;
    }
    
    console.log('Initializing database schema...');
    
    try {
      // Create users table with password history
      await this.query(`
        CREATE TABLE users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) NOT NULL UNIQUE,
          username VARCHAR(100) UNIQUE,
          password_hash VARCHAR(255) NOT NULL,
          first_name VARCHAR(100),
          last_name VARCHAR(100),
          is_verified BOOLEAN DEFAULT FALSE,
          is_active BOOLEAN DEFAULT TRUE,
          verification_token VARCHAR(255),
          reset_token VARCHAR(255),
          reset_token_expires_at TIMESTAMP,
          mfa_secret VARCHAR(255),
          mfa_enabled BOOLEAN DEFAULT FALSE,
          mfa_backup_codes JSONB,
          roles TEXT[] DEFAULT ARRAY['user'],
          failed_login_attempts INTEGER DEFAULT 0,
          last_failed_login TIMESTAMP,
          account_locked_until TIMESTAMP,
          last_login TIMESTAMP,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      
      // Create password history table
      await this.query(`
        CREATE TABLE password_history (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          password_hash VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      
      // Create refresh_tokens table
      await this.query(`
        CREATE TABLE refresh_tokens (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          token_hash VARCHAR(255) NOT NULL UNIQUE,
          device_info JSONB,
          ip_address VARCHAR(50),
          is_revoked BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          expires_at TIMESTAMP NOT NULL,
          last_used_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      
      // Create login_attempts table for security tracking
      await this.query(`
        CREATE TABLE login_attempts (
          id SERIAL PRIMARY KEY,
          user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
          ip_address VARCHAR(50),
          user_agent TEXT,
          device_info JSONB,
          location JSONB,
          status VARCHAR(20),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      
      // Create social_accounts table for OAuth
      await this.query(`
        CREATE TABLE social_accounts (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          provider VARCHAR(20) NOT NULL,
          provider_user_id VARCHAR(255) NOT NULL,
          email VARCHAR(255),
          name VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          UNIQUE(provider, provider_user_id)
        );
      `);
      
      // Create indexes for performance
      await this.query(`CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);`);
      await this.query(`CREATE INDEX idx_login_attempts_user_id ON login_attempts(user_id);`);
      await this.query(`CREATE INDEX idx_social_accounts_user_id ON social_accounts(user_id);`);
      await this.query(`CREATE INDEX idx_password_history_user_id ON password_history(user_id);`);
      
      console.log('Database schema initialized successfully');
    } catch (error) {
      console.error('Error initializing database schema:', error);
      throw error;
    }
  },
  
  /**
   * Close database connection
   * @returns {Promise<void>}
   */
  async close() {
    try {
      await pool.end();
      isConnected = false;
      console.log('Database connection closed');
    } catch (error) {
      console.error('Error closing database connection:', error);
      throw error;
    }
  },
  
  /**
   * Ping database to check connectivity
   * @returns {Promise<boolean>} Connection status
   */
  async ping() {
    try {
      await this.query('SELECT 1');
      return true;
    } catch (error) {
      console.error('Database ping failed:', error);
      return false;
    }
  }
};

module.exports = db;