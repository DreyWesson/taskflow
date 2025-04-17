/**
 * Core User Management Helper Functions
 * Handles basic user operations like CRUD and authentication
 */

const { v4: uuidv4 } = require("uuid");
const postgres = require("../../db/postgres");
const redis = require("../../db/redis");
const config = require("../../config");
const { ApiError } = require("../../utils/apiError");
const { hashPassword, validatePassword } = require("./passwordHelpers");
const { generateVerificationToken } = require("./emailHelpers");
const Token = require("../Token");

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Map database user record to API user object
 * @param {Object} dbUser - Database user record
 * @returns {Object} Formatted user object
 */
const mapUserRecord = (dbUser) => {
  if (!dbUser) return null;

  return {
    id: dbUser.id,
    email: dbUser.email,
    firstName: dbUser.first_name,
    lastName: dbUser.last_name,
    fullName: `${dbUser.first_name} ${dbUser.last_name}`,
    isActive: dbUser.is_active,
    isEmailVerified: dbUser.is_email_verified,
    mfaEnabled: dbUser.mfa_enabled,
    lastLoginAt: dbUser.last_login_at,
    createdAt: dbUser.created_at,
    updatedAt: dbUser.updated_at,
    metadata: dbUser.metadata || {},
    roles: dbUser.roles || [],
    permissions: dbUser.permissions || [],
  };
};

/**
 * Create a new user
 * @param {Object} userData - User data
 * @returns {Promise<Object>} Created user
 */

const createUser = async (userData) => {
  // Validate required fields
  if (!userData.email || !userData.password) {
    throw new ApiError("Email and password are required", 400);
  }

  try {
    // Hash password
    const hashedPassword = await hashPassword(userData.password);

    // Generate verification token if email verification is enabled
    const verificationToken = config.email.enabled
      ? generateVerificationToken()
      : null;

    // Start a transaction to ensure data consistency
    return await postgres.transaction(async (client) => {
      // Check if email already exists
      const existingUser = await client.queryOne(
        "SELECT id FROM users WHERE email = $1",
        [userData.email.toLowerCase()]
      );

      if (existingUser) {
        throw new ApiError("Email already in use", 409);
      }

      // Generate unique ID
      const userId = uuidv4();

      // Insert user
      const result = await client.queryOne(
        `INSERT INTO users (
          id, email, password, first_name, last_name, 
          is_active, is_email_verified, verification_token,
          metadata
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING id, email, first_name, last_name, is_active, 
                  is_email_verified, created_at, updated_at, metadata`,
        [
          userId,
          userData.email.toLowerCase(),
          hashedPassword,
          userData.firstName,
          userData.lastName,
          userData.isActive !== undefined ? userData.isActive : true,
          userData.isEmailVerified !== undefined
            ? userData.isEmailVerified
            : false,
          verificationToken,
          userData.metadata || {},
        ]
      );

      // If roles were provided, assign them to the user
      if (userData.roles && Array.isArray(userData.roles) && userData.roles.length > 0) {
        // Insert role assignments - CHANGED: Removed id column
        const roleValues = userData.roles.map(roleId => [userId, roleId]);
        
        await client.query(
          `INSERT INTO user_roles (user_id, role_id)
          VALUES ${roleValues.map((_, i) => `($${i * 2 + 1}, $${i * 2 + 2})`).join(", ")}`,
          roleValues.flat()
        );
      } else {
        // Assign default role if available
        const defaultRole = await client.queryOne(
          "SELECT id FROM roles WHERE is_default = true LIMIT 1"
        );

        if (defaultRole) {
          await client.query(
            "INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2)",
            [userId, defaultRole.id]
          );
        }
      }

      // Get the user with roles
      const createdUser = await getUserById(userId, client);

      return {
        user: createdUser,
        verificationToken,
      };
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Handle unique constraint violation (duplicate role assignment)
    if (error.code === '23505') {
      throw new ApiError("User already has one or more of the specified roles", 400);
    }

    logger.error("Error creating user:", error);
    logger.error("Error details:", {
      message: error.message,
      code: error.code,
      detail: error.detail,
      hint: error.hint,
      position: error.position,
    });
    throw new ApiError("Failed to create user", 500);
  }
};

/**
 * Get user by ID
 * @param {string} id - User ID
 * @param {Object} [client] - Optional DB client for transactions
 * @returns {Promise<Object>} User object
 */
const getUserById = async (id, client = null) => {
  try {
    // Try to get from cache first
    if (redis.isConnected && !client) {
      const cachedUser = await redis.get(`user:${id}`);
      if (cachedUser) {
        return cachedUser;
      }
    }

    // Get the database client
    const dbClient = client || postgres;

    // Get user with roles
    // const result = await dbClient.queryOne(
    //   `SELECT u.id, u.email, u.first_name, u.last_name, u.is_active, 
    //           u.is_email_verified, u.mfa_enabled, u.last_login_at,
    //           u.created_at, u.updated_at, u.metadata,
    //           COALESCE(
    //             json_agg(
    //               json_build_object(
    //                 'id', r.id,
    //                 'name', r.name,
    //                 'description', r.description
    //               )
    //             ) FILTER (WHERE r.id IS NOT NULL), 
    //             '[]'
    //           ) as roles
    //    FROM users u
    //    LEFT JOIN user_roles ur ON u.id = ur.user_id
    //    LEFT JOIN roles r ON ur.role_id = r.id
    //    WHERE u.id = $1
    //    GROUP BY u.id`,
    //   [id]
    // );
    const result = await dbClient.queryOne(
      `SELECT u.id, u.email, u.first_name, u.last_name, u.is_active, 
              u.is_email_verified, u.mfa_enabled, u.last_login_at,
              u.created_at, u.updated_at, u.metadata,
              COALESCE(
                json_agg(
                  json_build_object(
                    'id', r.id,
                    'name', r.name,
                    'description', r.description
                  )
                ) FILTER (WHERE r.id IS NOT NULL), 
                '[]'
              ) as roles
       FROM users u
       LEFT JOIN user_roles ur ON u.id = ur.user_id
       LEFT JOIN roles r ON ur.role_id = r.id
       WHERE u.id = $1
       GROUP BY u.id`,
      [id]
    );

    if (!result) {
      return null;
    }

    // Format user data
    const user = mapUserRecord(result);

    // Cache user if not in a transaction
    if (redis.isConnected && !client) {
      await redis.set(`user:${id}`, user, config.redis.ttl.cache);
    }

    return user;
  } catch (error) {
    logger.error(`Error fetching user by ID ${id}:`, error);
    throw new ApiError("Failed to fetch user", 500);
  }
};

/**
 * Get user by email
 * @param {string} email - User email
 * @returns {Promise<Object>} User object
 */
const getUserByEmail = async (email) => {
  try {
    // Find user ID by email
    const result = await postgres.queryOne(
      "SELECT id FROM users WHERE email = $1",
      [email.toLowerCase()]
    );

    if (!result) {
      return null;
    }

    // Get complete user data by ID
    return await getUserById(result.id);
  } catch (error) {
    logger.error(`Error fetching user by email ${email}:`, error);
    throw new ApiError("Failed to fetch user", 500);
  }
};

/**
 * Authenticate a user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} User data if authenticated
 */
const authenticateUser = async (email, password) => {
  try {
    // Get user with password
    const user = await postgres.queryOne(
      `SELECT id, password, is_active, login_attempts, 
              account_locked_until, mfa_enabled
       FROM users 
       WHERE email = $1`,
      [email.toLowerCase()]
    );

    if (!user) {
      // Use a constant time comparison to prevent timing attacks
      await validatePassword(
        password,
        "$2b$10$invalidhashfornonexistentpassword"
      );
      return null;
    }

    // Check if account is locked
    if (
      user.account_locked_until &&
      new Date(user.account_locked_until) > new Date()
    ) {
      throw new ApiError(
        "Account is temporarily locked. Please try again later.",
        403,
        "ACCOUNT_LOCKED"
      );
    }

    // Validate password
    const isValid = await validatePassword(password, user.password);

    // Update login attempts
    if (config.security.accountLockout.enabled) {
      if (isValid) {
        // Reset login attempts on successful login
        await postgres.query(
          "UPDATE users SET login_attempts = 0, account_locked_until = NULL WHERE id = $1",
          [user.id]
        );
      } else {
        // Increment login attempts
        const attempts = (user.login_attempts || 0) + 1;
        let lockedUntil = null;

        // Lock account if max attempts exceeded
        if (attempts >= config.security.accountLockout.maxAttempts) {
          // Calculate lockout time (with optional incremental backoff)
          const lockoutMinutes = config.security.accountLockout
            .incrementalLockout
            ? Math.min(
                60,
                config.security.accountLockout.duration *
                  Math.pow(
                    2,
                    attempts - config.security.accountLockout.maxAttempts
                  )
              )
            : config.security.accountLockout.duration;

          lockedUntil = new Date(Date.now() + lockoutMinutes * 60 * 1000);

          logger.warn(
            `Account locked for ${email} after ${attempts} failed attempts`
          );
        }

        await postgres.query(
          "UPDATE users SET login_attempts = $1, account_locked_until = $2 WHERE id = $3",
          [attempts, lockedUntil, user.id]
        );

        if (lockedUntil) {
          throw new ApiError(
            "Account is temporarily locked due to too many failed attempts",
            403,
            "ACCOUNT_LOCKED"
          );
        }
      }
    }

    // If password doesn't match
    if (!isValid) {
      return null;
    }

    // Check if account is active
    if (!user.is_active) {
      throw new ApiError(
        "Account is inactive or suspended",
        403,
        "ACCOUNT_INACTIVE"
      );
    }

    // Get full user data if authenticated
    const userData = await getUserById(user.id);

    // Return authentication result
    return {
      user: userData,
      requiresMfa: user.mfa_enabled,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error authenticating user ${email}:`, error);
    throw new ApiError("Authentication failed", 500);
  }
};

/**
 * Update a user's profile
 * @param {string} userId - User ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated user
 */
const updateUser = async (userId, updateData) => {
  // Prevent updating sensitive fields directly
  const sensitiveFields = [
    "password",
    "email",
    "is_email_verified",
    "verification_token",
  ];
  const safeUpdateData = { ...updateData };

  sensitiveFields.forEach((field) => {
    delete safeUpdateData[field];
  });

  try {
    // Start a transaction
    return await postgres.transaction(async (client) => {
      // Check if user exists
      const existingUser = await client.queryOne(
        "SELECT id FROM users WHERE id = $1",
        [userId]
      );

      if (!existingUser) {
        throw new ApiError("User not found", 404);
      }

      // Build update query
      const updates = [];
      const values = [];
      let paramIndex = 1;

      // Map camelCase to snake_case for database
      const fieldMap = {
        firstName: "first_name",
        lastName: "last_name",
        isActive: "is_active",
        mfaEnabled: "mfa_enabled",
        mfaSecret: "mfa_secret",
        metadata: "metadata",
      };

      // Build SET clause for each field
      Object.entries(safeUpdateData).forEach(([key, value]) => {
        if (value !== undefined && fieldMap[key]) {
          updates.push(`${fieldMap[key]} = $${paramIndex}`);
          values.push(value);
          paramIndex++;
        }
      });

      // Always update the updated_at timestamp
      updates.push(`updated_at = NOW()`);

      // If nothing to update, return the current user
      if (updates.length === 0) {
        return await getUserById(userId);
      }

      // Execute update
      await client.query(
        `UPDATE users SET ${updates.join(", ")} WHERE id = $${paramIndex}`,
        [...values, userId]
      );

      // Update roles if provided
      if (updateData.roles && Array.isArray(updateData.roles)) {
        // Delete existing roles
        await client.query("DELETE FROM user_roles WHERE user_id = $1", [
          userId,
        ]);

        // Insert new roles
        if (updateData.roles.length > 0) {
          const roleValues = updateData.roles.map((roleId) => {
            return [uuidv4(), userId, roleId];
          });

          await client.query(
            `INSERT INTO user_roles (id, user_id, role_id) 
             VALUES ${roleValues
               .map((_, i) => `($${i * 3 + 1}, $${i * 3 + 2}, $${i * 3 + 3})`)
               .join(", ")}`,
            roleValues.flat()
          );
        }
      }

      // Clear user cache
      if (redis.isConnected) {
        await redis.del(`user:${userId}`);
      }

      // Get updated user
      return await getUserById(userId, client);
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error updating user ${userId}:`, error);
    throw new ApiError("Failed to update user", 500);
  }
};

/**
 * Update user's last login time
 * @param {string} userId - User ID
 * @param {Object} loginInfo - Login information
 * @returns {Promise<boolean>} Success status
 */
const updateLoginTimestamp = async (userId, loginInfo = {}) => {
  try {
    await postgres.query(
      `UPDATE users 
       SET last_login_at = NOW(), 
           last_login_ip = $1,
           login_attempts = 0,
           account_locked_until = NULL
       WHERE id = $2`,
      [loginInfo.ip || null, userId]
    );

    // Clear user cache
    if (redis.isConnected) {
      await redis.del(`user:${userId}`);
    }

    return true;
  } catch (error) {
    logger.error(`Error updating login timestamp for user ${userId}:`, error);
    // Don't throw, this is a non-critical operation
    return false;
  }
};

/**
 * Delete a user
 * @param {string} userId - User ID
 * @param {boolean} hardDelete - Whether to permanently delete
 * @returns {Promise<boolean>} Success status
 */
const deleteUser = async (userId, hardDelete = false) => {
  try {
    return await postgres.transaction(async (client) => {
      if (hardDelete) {
        // Permanent deletion
        // First delete from related tables
        await client.query("DELETE FROM user_roles WHERE user_id = $1", [
          userId,
        ]);
        await client.query("DELETE FROM refresh_tokens WHERE user_id = $1", [
          userId,
        ]);

        // Then delete the user
        await client.query("DELETE FROM users WHERE id = $1", [userId]);
      } else {
        // Soft deletion - just mark as inactive and anonymize sensitive data
        await client.query(
          `UPDATE users 
           SET is_active = false, 
               first_name = 'Deleted',
               last_name = 'User',
               metadata = '{}',
               email = $1,
               updated_at = NOW()
           WHERE id = $2`,
          [
            `deleted-${Date.now()}-${userId.substring(0, 8)}@deleted.com`,
            userId,
          ]
        );

        // Still delete role associations and tokens
        await client.query("DELETE FROM user_roles WHERE user_id = $1", [
          userId,
        ]);
        await client.query("DELETE FROM refresh_tokens WHERE user_id = $1", [
          userId,
        ]);
      }

      // Revoke all tokens
      if (redis.isConnected || redis.isFallbackActive) {
        await Token.revokeRefreshToken(null, {
          userId,
          revokeAll: true,
          reason: "Account deleted",
        });

        // Clear user cache
        await redis.del(`user:${userId}`);
      }

      return true;
    });
  } catch (error) {
    logger.error(`Error deleting user ${userId}:`, error);
    throw new ApiError("Failed to delete user", 500);
  }
};

/**
 * Search for users with filters
 * @param {Object} filters - Search filters
 * @param {Object} pagination - Pagination options
 * @returns {Promise<Object>} Search results with pagination
 */
const searchUsers = async (filters = {}, pagination = {}) => {
  try {
    // Default pagination
    const page = pagination.page || 1;
    const limit = Math.min(pagination.limit || 20, 100);
    const offset = (page - 1) * limit;

    // Build WHERE clause
    const where = [];
    const params = [];
    let paramIndex = 1;

    // Process filters
    if (filters.email) {
      where.push(`u.email ILIKE $${paramIndex}`);
      params.push(`%${filters.email}%`);
      paramIndex++;
    }

    if (filters.firstName) {
      where.push(`u.first_name ILIKE $${paramIndex}`);
      params.push(`%${filters.firstName}%`);
      paramIndex++;
    }

    if (filters.lastName) {
      where.push(`u.last_name ILIKE $${paramIndex}`);
      params.push(`%${filters.lastName}%`);
      paramIndex++;
    }

    if (filters.isActive !== undefined) {
      where.push(`u.is_active = $${paramIndex}`);
      params.push(filters.isActive);
      paramIndex++;
    }

    if (filters.isEmailVerified !== undefined) {
      where.push(`u.is_email_verified = $${paramIndex}`);
      params.push(filters.isEmailVerified);
      paramIndex++;
    }

    if (filters.roleId) {
      where.push(
        `EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = $${paramIndex})`
      );
      params.push(filters.roleId);
      paramIndex++;
    }

    if (filters.createdAfter) {
      where.push(`u.created_at >= $${paramIndex}`);
      params.push(new Date(filters.createdAfter));
      paramIndex++;
    }

    if (filters.createdBefore) {
      where.push(`u.created_at <= $${paramIndex}`);
      params.push(new Date(filters.createdBefore));
      paramIndex++;
    }

    // Build WHERE clause string
    const whereClause = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";

    // Get sort parameters
    const sortField = filters.sortBy || "created_at";
    const sortOrder = filters.sortOrder === "asc" ? "ASC" : "DESC";

    // Valid sort fields with their DB column names
    const validSortFields = {
      createdAt: "u.created_at",
      updatedAt: "u.updated_at",
      email: "u.email",
      firstName: "u.first_name",
      lastName: "u.last_name",
      isActive: "u.is_active",
      lastLoginAt: "u.last_login_at",
    };

    // Use the mapped sort field or default to created_at
    const dbSortField = validSortFields[sortField] || "u.created_at";

    // Count total users matching filters
    const countQuery = `
      SELECT COUNT(*) AS total
      FROM users u
      ${whereClause}
    `;

    const countResult = await postgres.queryOne(countQuery, params);
    const total = parseInt(countResult.total);

    // Get paginated users
    const usersQuery = `
      SELECT u.id, u.email, u.first_name, u.last_name, u.is_active, 
             u.is_email_verified, u.mfa_enabled, u.last_login_at,
             u.created_at, u.updated_at, u.metadata,
             COALESCE(
               json_agg(
                 json_build_object(
                   'id', r.id,
                   'name', r.name,
                   'description', r.description
                 )
               ) FILTER (WHERE r.id IS NOT NULL), 
               '[]'
             ) as roles
      FROM users u
      LEFT JOIN user_roles ur ON u.id = ur.user_id
      LEFT JOIN roles r ON ur.role_id = r.id
      ${whereClause}
      GROUP BY u.id
      ORDER BY ${dbSortField} ${sortOrder}
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    const usersResult = await postgres.queryMany(usersQuery, [
      ...params,
      limit,
      offset,
    ]);

    // Format users
    const users = usersResult.map(mapUserRecord);

    // Calculate pagination info
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage,
        hasPrevPage,
      },
    };
  } catch (error) {
    logger.error("Error searching users:", error);
    throw new ApiError("Failed to search users", 500);
  }
};

/**
 * Get user statistics
 * @returns {Promise<Object>} User statistics
 */
const getUserStats = async () => {
  try {
    const stats = await postgres.queryOne(`
      SELECT 
        COUNT(*) AS total_users,
        SUM(CASE WHEN is_active = true THEN 1 ELSE 0 END) AS active_users,
        SUM(CASE WHEN is_email_verified = true THEN 1 ELSE 0 END) AS verified_users,
        SUM(CASE WHEN mfa_enabled = true THEN 1 ELSE 0 END) AS mfa_users,
        MAX(created_at) AS latest_signup,
        COUNT(CASE WHEN created_at > NOW() - INTERVAL '30 days' THEN 1 END) AS new_users_30_days
      FROM users
    `);

    return {
      totalUsers: parseInt(stats.total_users || 0),
      activeUsers: parseInt(stats.active_users || 0),
      verifiedUsers: parseInt(stats.verified_users || 0),
      mfaEnabledUsers: parseInt(stats.mfa_users || 0),
      latestSignup: stats.latest_signup,
      newUsers30Days: parseInt(stats.new_users_30_days || 0),
    };
  } catch (error) {
    logger.error("Error getting user statistics:", error);
    throw new ApiError("Failed to get user statistics", 500);
  }
};

module.exports = {
  mapUserRecord,
  createUser,
  getUserById,
  getUserByEmail,
  authenticateUser,
  updateUser,
  updateLoginTimestamp,
  deleteUser,
  searchUsers,
  getUserStats,
};
