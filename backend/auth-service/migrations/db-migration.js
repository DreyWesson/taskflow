const postgres = require("../src/db/postgres");
const logger = require("../src/utils/logger");

const runMigrations = async () => {
  try {
    await postgres.query(`
      -- Create tables if they don't exist
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        is_active BOOLEAN DEFAULT true,
        is_email_verified BOOLEAN DEFAULT false,
        verification_token VARCHAR(255),
        last_login_at TIMESTAMP,
        mfa_enabled BOOLEAN DEFAULT false,
        mfa_secret VARCHAR(100),
        metadata JSONB DEFAULT '{}',
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS roles (
        id UUID PRIMARY KEY,
        name VARCHAR(50) NOT NULL UNIQUE,
        description TEXT,
        permissions JSONB,
        is_system BOOLEAN DEFAULT false,
        is_default BOOLEAN DEFAULT false,
        parent_role_id UUID REFERENCES roles(id),
        metadata JSONB,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS user_roles (
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        PRIMARY KEY (user_id, role_id)
      );

      CREATE TABLE IF NOT EXISTS auth_activities (
        id UUID PRIMARY KEY,
        activity_type VARCHAR(50) NOT NULL,
        user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        email VARCHAR(255),
        success BOOLEAN NOT NULL DEFAULT false,
        ip_address VARCHAR(45),
        user_agent TEXT,
        details JSONB,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      -- Add any missing columns to existing tables
      DO $$
      BEGIN
        -- Users table
        IF NOT EXISTS (
          SELECT FROM information_schema.columns 
          WHERE table_name = 'users' AND column_name = 'verification_token'
        ) THEN
          ALTER TABLE users ADD COLUMN verification_token VARCHAR(255);
        END IF;
        
        IF NOT EXISTS (
          SELECT FROM information_schema.columns 
          WHERE table_name = 'users' AND column_name = 'metadata'
        ) THEN
          ALTER TABLE users ADD COLUMN metadata JSONB DEFAULT '{}';
        END IF;

        IF NOT EXISTS (
          SELECT FROM information_schema.columns 
          WHERE table_name = 'users' AND column_name = 'last_login_at'
        ) THEN
          ALTER TABLE users ADD COLUMN last_login_at TIMESTAMP;
        END IF;

        IF NOT EXISTS (
          SELECT FROM information_schema.columns 
          WHERE table_name = 'users' AND column_name = 'mfa_enabled'
        ) THEN
          ALTER TABLE users 
          ADD COLUMN mfa_enabled BOOLEAN DEFAULT false,
          ADD COLUMN mfa_secret VARCHAR(100);
        END IF;

        -- Create indexes
        IF NOT EXISTS (
          SELECT FROM pg_indexes 
          WHERE indexname = 'idx_users_email'
        ) THEN
          CREATE INDEX idx_users_email ON users(email);
        END IF;

        IF NOT EXISTS (
          SELECT FROM pg_indexes 
          WHERE indexname = 'idx_auth_activities_user_id'
        ) THEN
          CREATE INDEX idx_auth_activities_user_id ON auth_activities(user_id);
        END IF;
      END $$;
    `);

    await postgres.query(`
      -- Insert or update system roles
      INSERT INTO roles (id, name, description, permissions, is_system, is_default, created_at)
      VALUES 
        ('7143cc94-fea0-446b-a22e-780fe343bb2c', 'admin', 'Administrator with full system access', '["*:*"]', true, false, NOW()),
        ('f30ff871-8f61-4050-b34a-52c87444ee73', 'user', 'Regular user with basic access', '["users:read-self","users:update-self"]', true, true, NOW()),
        ('6667a9a8-0070-4c38-9019-9a6b74a7fa40', 'guest', 'Limited access for unauthenticated users', '["auth:login","auth:register"]', true, false, NOW())
      ON CONFLICT (name) DO UPDATE SET
        description = EXCLUDED.description,
        permissions = EXCLUDED.permissions,
        is_system = EXCLUDED.is_system,
        is_default = EXCLUDED.is_default,
        updated_at = NOW()
      WHERE roles.description IS DISTINCT FROM EXCLUDED.description
         OR roles.permissions IS DISTINCT FROM EXCLUDED.permissions
         OR roles.is_system IS DISTINCT FROM EXCLUDED.is_system
         OR roles.is_default IS DISTINCT FROM EXCLUDED.is_default;
    `);

    logger.info('Database migrations completed successfully');
    return { success: true, message: 'Migrations completed successfully' };
  } catch (error) {
    logger.error('Migration error:', error);
    throw error;
  }
};

module.exports = runMigrations;