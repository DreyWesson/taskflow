/**
 * Role Model
 * Handles role management, permissions, and user-role relationships
 */

const { v4: uuidv4 } = require("uuid");
const postgres = require("../db/postgres");
const redis = require("../db/redis");
const config = require("../config");
const { ApiError } = require("../utils/apiError");

// Logger (replace with actual logger when implemented)
const logger = console;

/**
 * Map database role record to API role object
 * @param {Object} dbRole - Database role record
 * @returns {Object} Formatted role object
 */
const mapRoleRecord = (dbRole) => {
  if (!dbRole) return null;

  return {
    id: dbRole.id,
    name: dbRole.name,
    description: dbRole.description || "",
    permissions: dbRole.permissions || [],
    isDefault: dbRole.is_default || false,
    isSystem: dbRole.is_system || false,
    parentRoleId: dbRole.parent_role_id || null,
    metadata: dbRole.metadata || {},
    createdAt: dbRole.created_at,
    updatedAt: dbRole.updated_at,
  };
};

/**
 * Validate role name format and uniqueness
 * @param {string} name - Role name to validate
 * @param {string} [excludeId] - Role ID to exclude from uniqueness check
 * @param {Object} [client] - Optional database client for transactions
 * @returns {Promise<boolean>} True if valid
 */
const validateRoleName = async (name, excludeId = null, client = null) => {
  if (!name || typeof name !== "string") {
    throw new ApiError("Role name is required", 400);
  }

  // Check format (alphanumeric plus some special chars, no spaces)
  const nameRegex = /^[a-zA-Z0-9_\-:.]+$/;
  if (!nameRegex.test(name)) {
    throw new ApiError(
      "Role name can only contain letters, numbers, underscores, hyphens, colons, and periods",
      400,
      "INVALID_ROLE_NAME"
    );
  }

  const dbClient = client || postgres;

  // Check uniqueness
  const query = excludeId
    ? "SELECT id FROM roles WHERE name = $1 AND id != $2"
    : "SELECT id FROM roles WHERE name = $1";

  const params = excludeId ? [name, excludeId] : [name];

  const existing = await dbClient.queryOne(query, params);
  if (existing) {
    throw new ApiError(
      `Role name "${name}" is already in use`,
      409,
      "ROLE_NAME_EXISTS"
    );
  }

  return true;
};

/**
 * Validate permissions format
 * @param {Array} permissions - Array of permission strings
 * @returns {Array} Validated and formatted permissions
 */
const validatePermissions = (permissions) => {
  if (!permissions) return [];

  if (!Array.isArray(permissions)) {
    throw new ApiError(
      "Permissions must be an array",
      400,
      "INVALID_PERMISSIONS"
    );
  }

  // Check format and normalize
  return permissions.map((permission) => {
    if (typeof permission !== "string") {
      throw new ApiError(
        "All permissions must be strings",
        400,
        "INVALID_PERMISSION"
      );
    }

    // Format should be resource:action (e.g., users:read)
    const permRegex = /^[a-zA-Z0-9_\-]+:[a-zA-Z0-9_\-]+$/;
    if (!permRegex.test(permission)) {
      throw new ApiError(
        `Permission "${permission}" is invalid. Format should be resource:action (e.g., users:read)`,
        400,
        "INVALID_PERMISSION_FORMAT"
      );
    }

    return permission.toLowerCase();
  });
};

/**
 * Create a new role
 * @param {Object} roleData - Role data
 * @returns {Promise<Object>} Created role
 */
const createRole = async (roleData) => {
  try {
    // Validate required fields
    if (!roleData.name) {
      throw new ApiError("Role name is required", 400);
    }

    // Validate role name format and uniqueness
    await validateRoleName(roleData.name);

    // Validate permissions
    const permissions = validatePermissions(roleData.permissions);

    // Start a transaction
    return await postgres.transaction(async (client) => {
      // Generate unique ID
      const roleId = uuidv4();

      // Insert role
      const result = await client.queryOne(
        `INSERT INTO roles (
          id, name, description, permissions, 
          is_default, is_system, parent_role_id, metadata
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING id, name, description, permissions, 
                  is_default, is_system, parent_role_id, 
                  created_at, updated_at, metadata`,
        [
          roleId,
          roleData.name,
          roleData.description || "",
          JSON.stringify(permissions),
          roleData.isDefault || false,
          roleData.isSystem || false,
          roleData.parentRoleId || null,
          roleData.metadata || {},
        ]
      );

      // If this is set as default and isDefault is true, unset other default roles
      if (roleData.isDefault) {
        await client.query(
          `UPDATE roles 
           SET is_default = false 
           WHERE id != $1 AND is_default = true`,
          [roleId]
        );
      }

      // Map and return the role
      return mapRoleRecord(result);
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error("Error creating role:", error);
    throw new ApiError("Failed to create role", 500);
  }
};

/**
 * Get role by ID
 * @param {string} id - Role ID
 * @param {Object} [client] - Optional DB client for transactions
 * @returns {Promise<Object>} Role object
 */
const getRoleById = async (id, client = null) => {
  try {
    // Try to get from cache first
    if (redis.isConnected && !client) {
      const cachedRole = await redis.get(`role:${id}`);
      if (cachedRole) {
        return cachedRole;
      }
    }

    // Get the database client
    const dbClient = client || postgres;

    // Get role
    const result = await dbClient.queryOne(
      `SELECT id, name, description, permissions, is_default, 
              is_system, parent_role_id, metadata, created_at, updated_at
       FROM roles
       WHERE id = $1`,
      [id]
    );

    if (!result) {
      return null;
    }

    // Format role data
    const role = mapRoleRecord(result);

    // Cache role if not in a transaction
    if (redis.isConnected && !client) {
      await redis.set(`role:${id}`, role, config.redis.ttl.cache);
    }

    return role;
  } catch (error) {
    logger.error(`Error fetching role by ID ${id}:`, error);
    throw new ApiError("Failed to fetch role", 500);
  }
};

/**
 * Get role by name
 * @param {string} name - Role name
 * @returns {Promise<Object>} Role object
 */
const getRoleByName = async (name) => {
  try {
    // Find role ID by name
    const result = await postgres.queryOne(
      "SELECT id FROM roles WHERE name = $1",
      [name]
    );

    if (!result) {
      return null;
    }

    // Get complete role data by ID
    return await getRoleById(result.id);
  } catch (error) {
    logger.error(`Error fetching role by name ${name}:`, error);
    throw new ApiError("Failed to fetch role", 500);
  }
};

/**
 * Update a role
 * @param {string} roleId - Role ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated role
 */
const updateRole = async (roleId, updateData) => {
  try {
    // Start a transaction
    return await postgres.transaction(async (client) => {
      // Check if role exists
      const existingRole = await client.queryOne(
        "SELECT id, is_system FROM roles WHERE id = $1",
        [roleId]
      );

      if (!existingRole) {
        throw new ApiError("Role not found", 404);
      }

      // Prevent updates to system roles except for permissions
      if (
        existingRole.is_system &&
        (updateData.name !== undefined ||
          updateData.isDefault !== undefined ||
          updateData.isSystem !== undefined ||
          updateData.parentRoleId !== undefined)
      ) {
        throw new ApiError(
          "System roles cannot be modified except for permissions and description",
          403,
          "SYSTEM_ROLE_PROTECTED"
        );
      }

      // Validate role name if provided
      if (updateData.name !== undefined) {
        await validateRoleName(updateData.name, roleId, client);
      }

      // Validate permissions if provided
      let permissions = undefined;
      if (updateData.permissions !== undefined) {
        permissions = validatePermissions(updateData.permissions);
      }

      // Build update query
      const updates = [];
      const values = [];
      let paramIndex = 1;

      // Map camelCase to snake_case for database
      const fieldMap = {
        name: "name",
        description: "description",
        permissions: "permissions",
        isDefault: "is_default",
        isSystem: "is_system",
        parentRoleId: "parent_role_id",
        metadata: "metadata",
      };

      // Build SET clause for each field
      Object.entries(updateData).forEach(([key, value]) => {
        if (value !== undefined && fieldMap[key]) {
          // Handle permissions specially
          if (key === "permissions") {
            updates.push(`${fieldMap[key]} = $${paramIndex}`);
            values.push(JSON.stringify(permissions));
          } else {
            updates.push(`${fieldMap[key]} = $${paramIndex}`);
            values.push(value);
          }
          paramIndex++;
        }
      });

      // Always update the updated_at timestamp
      updates.push(`updated_at = NOW()`);

      // If nothing to update, return the current role
      if (updates.length === 0) {
        return await getRoleById(roleId);
      }

      // Execute update
      await client.query(
        `UPDATE roles SET ${updates.join(", ")} WHERE id = $${paramIndex}`,
        [...values, roleId]
      );

      // If this is set as default and isDefault is true, unset other default roles
      if (updateData.isDefault === true) {
        await client.query(
          `UPDATE roles 
           SET is_default = false 
           WHERE id != $1 AND is_default = true`,
          [roleId]
        );
      }

      // Clear role cache
      if (redis.isConnected) {
        await redis.del(`role:${roleId}`);
        await redis.del(`role:${roleId}:permissions`);
      }

      // Get updated role
      return await getRoleById(roleId, client);
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error updating role ${roleId}:`, error);
    throw new ApiError("Failed to update role", 500);
  }
};

/**
 * Delete a role
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} Success status
 */
const deleteRole = async (roleId) => {
  try {
    return await postgres.transaction(async (client) => {
      // Check if role exists
      const existingRole = await client.queryOne(
        "SELECT is_system FROM roles WHERE id = $1",
        [roleId]
      );

      if (!existingRole) {
        throw new ApiError("Role not found", 404);
      }

      // Prevent deletion of system roles
      if (existingRole.is_system) {
        throw new ApiError(
          "System roles cannot be deleted",
          403,
          "SYSTEM_ROLE_PROTECTED"
        );
      }

      // Check if role is used as parent for other roles
      const usedAsParent = await client.queryOne(
        "SELECT COUNT(*) as count FROM roles WHERE parent_role_id = $1",
        [roleId]
      );

      if (usedAsParent && parseInt(usedAsParent.count) > 0) {
        throw new ApiError(
          "Cannot delete role that is a parent for other roles",
          400,
          "ROLE_IN_USE_AS_PARENT"
        );
      }

      // Get role name for logging
      const roleInfo = await client.queryOne(
        "SELECT name FROM roles WHERE id = $1",
        [roleId]
      );

      // Delete role assignments
      await client.query("DELETE FROM user_roles WHERE role_id = $1", [roleId]);

      // Delete the role
      await client.query("DELETE FROM roles WHERE id = $1", [roleId]);

      // Clear role cache
      if (redis.isConnected) {
        await redis.del(`role:${roleId}`);
        await redis.del(`role:${roleId}:permissions`);
      }

      logger.info(`Deleted role ${roleInfo.name} (${roleId})`);

      return true;
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error deleting role ${roleId}:`, error);
    throw new ApiError("Failed to delete role", 500);
  }
};

/**
 * Get all permissions for a role including inherited ones
 * @param {string} roleId - Role ID
 * @returns {Promise<Array<string>>} Array of permissions
 */
// const getRolePermissions = async (roleId) => {
//   try {
//     // Try to get from cache first
//     if (redis.isConnected) {
//       const cachedPermissions = await redis.get(`role:${roleId}:permissions`);
//       if (cachedPermissions) {
//         return cachedPermissions;
//       }
//     }

//     // Get role with parent role info
//     const role = await postgres.queryOne(
//       `SELECT r.id, r.permissions, r.parent_role_id, p.permissions as parent_permissions
//        FROM roles r
//        LEFT JOIN roles p ON r.parent_role_id = p.id
//        WHERE r.id = $1`,
//       [roleId]
//     );

//     if (!role) {
//       return [];
//     }

//     // Parse permissions
//     let rolePermissions = [];
//     try {
//       rolePermissions = role.permissions ? JSON.parse(role.permissions) : [];
//     } catch (e) {
//       logger.error(`Error parsing permissions for role ${roleId}:`, e);
//       rolePermissions = [];
//     }

//     // Add parent permissions if available
//     let parentPermissions = [];
//     if (role.parent_role_id && role.parent_permissions) {
//       try {
//         parentPermissions = JSON.parse(role.parent_permissions);
//       } catch (e) {
//         logger.error(`Error parsing parent permissions for role ${roleId}:`, e);
//       }
//     }

//     // Combine and deduplicate permissions
//     const allPermissions = [...new Set([...rolePermissions, ...parentPermissions])];

//     // Cache the result
//     if (redis.isConnected) {
//       await redis.set(`role:${roleId}:permissions`, allPermissions, config.redis.ttl.cache);
//     }

//     return allPermissions;
//   } catch (error) {
//     logger.error(`Error getting permissions for role ${roleId}:`, error);
//     throw new ApiError('Failed to get role permissions', 500);
//   }
// };
// Fix for the Role.js file - update the getRolePermissions function
const getRolePermissions = async (roleId) => {
  try {
    // Try to get from cache first
    if (redis.isConnected) {
      const cachedPermissions = await redis.get(`role:${roleId}:permissions`);
      if (cachedPermissions) {
        return cachedPermissions;
      }
    }

    // Get role with parent role info
    const role = await postgres.queryOne(
      `SELECT r.id, r.permissions, r.parent_role_id, p.permissions as parent_permissions
         FROM roles r
         LEFT JOIN roles p ON r.parent_role_id = p.id
         WHERE r.id = $1`,
      [roleId]
    );

    if (!role) {
      return [];
    }

    // Parse permissions
    let rolePermissions = [];
    try {
      // Fix for the issue: The permissions column might already be a JSON object
      // due to JSONB conversion, or might be a string representation
      if (typeof role.permissions === "string") {
        rolePermissions = JSON.parse(role.permissions);
      } else if (role.permissions) {
        // If it's already an object, use it directly
        rolePermissions = role.permissions;
      }
    } catch (e) {
      logger.error(`Error parsing permissions for role ${roleId}:`, e);
      rolePermissions = [];
    }

    // Add parent permissions if available
    let parentPermissions = [];
    if (role.parent_role_id && role.parent_permissions) {
      try {
        // Also handle parent permissions the same way
        if (typeof role.parent_permissions === "string") {
          parentPermissions = JSON.parse(role.parent_permissions);
        } else if (role.parent_permissions) {
          parentPermissions = role.parent_permissions;
        }
      } catch (e) {
        logger.error(`Error parsing parent permissions for role ${roleId}:`, e);
      }
    }

    // Combine and deduplicate permissions
    const allPermissions = [
      ...new Set([...rolePermissions, ...parentPermissions]),
    ];

    // Cache the result
    if (redis.isConnected) {
      await redis.set(
        `role:${roleId}:permissions`,
        allPermissions,
        config.redis.ttl.cache
      );
    }

    return allPermissions;
  } catch (error) {
    logger.error(`Error getting permissions for role ${roleId}:`, error);
    throw new ApiError("Failed to get role permissions", 500);
  }
};

/**
 * Get all roles in the system
 * @param {Object} [filters] - Optional filters
 * @param {Object} [pagination] - Pagination options
 * @returns {Promise<Object>} Roles with pagination info
 */
const getAllRoles = async (filters = {}, pagination = {}) => {
  try {
    // Default pagination
    const page = pagination.page || 1;
    const limit = Math.min(pagination.limit || 20, 100);
    const offset = (page - 1) * limit;

    // Build WHERE clause
    const where = [];
    const params = [];
    let paramIndex = 1;

    // Apply filters
    if (filters.name) {
      where.push(`name ILIKE $${paramIndex}`);
      params.push(`%${filters.name}%`);
      paramIndex++;
    }

    if (filters.isDefault !== undefined) {
      where.push(`is_default = $${paramIndex}`);
      params.push(filters.isDefault);
      paramIndex++;
    }

    if (filters.isSystem !== undefined) {
      where.push(`is_system = $${paramIndex}`);
      params.push(filters.isSystem);
      paramIndex++;
    }

    // Build WHERE clause string
    const whereClause = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";

    // Count total roles
    const countQuery = `
      SELECT COUNT(*) AS total
      FROM roles
      ${whereClause}
    `;

    const countResult = await postgres.queryOne(countQuery, params);
    const total = parseInt(countResult.total);

    // Get roles
    const rolesQuery = `
      SELECT id, name, description, permissions, is_default, 
             is_system, parent_role_id, metadata, created_at, updated_at
      FROM roles
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    const rolesResult = await postgres.queryMany(rolesQuery, [
      ...params,
      limit,
      offset,
    ]);

    // Map roles
    const roles = rolesResult.map(mapRoleRecord);

    // Pagination info
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return {
      roles,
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
    logger.error("Error getting all roles:", error);
    throw new ApiError("Failed to get roles", 500);
  }
};

/**
 * Add permissions to a role
 * @param {string} roleId - Role ID
 * @param {Array<string>} permissions - Permissions to add
 * @returns {Promise<Object>} Updated role
 */
const addPermissionsToRole = async (roleId, permissions) => {
  try {
    // Validate permissions
    const newPermissions = validatePermissions(permissions);
    if (newPermissions.length === 0) {
      throw new ApiError("No valid permissions provided", 400);
    }

    return await postgres.transaction(async (client) => {
      // Get current role
      const role = await client.queryOne(
        "SELECT permissions FROM roles WHERE id = $1",
        [roleId]
      );

      if (!role) {
        throw new ApiError("Role not found", 404);
      }

      // Parse current permissions
      let currentPermissions = [];
      try {
        currentPermissions = role.permissions
          ? JSON.parse(role.permissions)
          : [];
      } catch (e) {
        logger.error(`Error parsing permissions for role ${roleId}:`, e);
        currentPermissions = [];
      }

      // Combine and deduplicate permissions
      const updatedPermissions = [
        ...new Set([...currentPermissions, ...newPermissions]),
      ];

      // Update role
      await client.query(
        `UPDATE roles 
         SET permissions = $1, 
             updated_at = NOW()
         WHERE id = $2`,
        [JSON.stringify(updatedPermissions), roleId]
      );

      // Clear role cache
      if (redis.isConnected) {
        await redis.del(`role:${roleId}`);
        await redis.del(`role:${roleId}:permissions`);
      }

      // Get updated role
      return await getRoleById(roleId, client);
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error adding permissions to role ${roleId}:`, error);
    throw new ApiError("Failed to add permissions to role", 500);
  }
};

/**
 * Remove permissions from a role
 * @param {string} roleId - Role ID
 * @param {Array<string>} permissions - Permissions to remove
 * @returns {Promise<Object>} Updated role
 */
const removePermissionsFromRole = async (roleId, permissions) => {
  try {
    // Validate permissions
    const permissionsToRemove = validatePermissions(permissions);
    if (permissionsToRemove.length === 0) {
      throw new ApiError("No valid permissions provided", 400);
    }

    return await postgres.transaction(async (client) => {
      // Get current role
      const role = await client.queryOne(
        "SELECT permissions FROM roles WHERE id = $1",
        [roleId]
      );

      if (!role) {
        throw new ApiError("Role not found", 404);
      }

      // Parse current permissions
      let currentPermissions = [];
      try {
        currentPermissions = role.permissions
          ? JSON.parse(role.permissions)
          : [];
      } catch (e) {
        logger.error(`Error parsing permissions for role ${roleId}:`, e);
        currentPermissions = [];
      }

      // Filter out permissions to remove
      const updatedPermissions = currentPermissions.filter(
        (perm) => !permissionsToRemove.includes(perm)
      );

      // Update role
      await client.query(
        `UPDATE roles 
         SET permissions = $1, 
             updated_at = NOW()
         WHERE id = $2`,
        [JSON.stringify(updatedPermissions), roleId]
      );

      // Clear role cache
      if (redis.isConnected) {
        await redis.del(`role:${roleId}`);
        await redis.del(`role:${roleId}:permissions`);
      }

      // Get updated role
      return await getRoleById(roleId, client);
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error removing permissions from role ${roleId}:`, error);
    throw new ApiError("Failed to remove permissions from role", 500);
  }
};

/**
 * Assign a role to a user
 * @param {string} userId - User ID
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} Success status
 */
const assignRoleToUser = async (userId, roleId) => {
  try {
    return await postgres.transaction(async (client) => {
      // Check if user exists
      const user = await client.queryOne("SELECT id FROM users WHERE id = $1", [
        userId,
      ]);

      if (!user) {
        throw new ApiError("User not found", 404);
      }

      // Check if role exists
      const role = await client.queryOne("SELECT id FROM roles WHERE id = $1", [
        roleId,
      ]);

      if (!role) {
        throw new ApiError("Role not found", 404);
      }

      // Check if assignment already exists
      const existing = await client.queryOne(
        "SELECT id FROM user_roles WHERE user_id = $1 AND role_id = $2",
        [userId, roleId]
      );

      if (existing) {
        // Already assigned
        return true;
      }

      // Create assignment
      await client.query(
        "INSERT INTO user_roles (id, user_id, role_id) VALUES ($1, $2, $3)",
        [uuidv4(), userId, roleId]
      );

      // Clear user cache
      if (redis.isConnected) {
        await redis.del(`user:${userId}`);
      }

      return true;
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error assigning role ${roleId} to user ${userId}:`, error);
    throw new ApiError("Failed to assign role to user", 500);
  }
};

/**
 * Remove a role from a user
 * @param {string} userId - User ID
 * @param {string} roleId - Role ID
 * @returns {Promise<boolean>} Success status
 */
const removeRoleFromUser = async (userId, roleId) => {
  try {
    return await postgres.transaction(async (client) => {
      // Delete assignment
      await client.query(
        "DELETE FROM user_roles WHERE user_id = $1 AND role_id = $2",
        [userId, roleId]
      );

      // Clear user cache
      if (redis.isConnected) {
        await redis.del(`user:${userId}`);
      }

      return true;
    });
  } catch (error) {
    logger.error(`Error removing role ${roleId} from user ${userId}:`, error);
    throw new ApiError("Failed to remove role from user", 500);
  }
};

/**
 * Get all users with a specific role
 * @param {string} roleId - Role ID
 * @param {Object} [pagination] - Pagination options
 * @returns {Promise<Object>} Users with pagination info
 */
const getUsersWithRole = async (roleId, pagination = {}) => {
  try {
    // Default pagination
    const page = pagination.page || 1;
    const limit = Math.min(pagination.limit || 20, 100);
    const offset = (page - 1) * limit;

    // Check if role exists
    const role = await postgres.queryOne("SELECT id FROM roles WHERE id = $1", [
      roleId,
    ]);

    if (!role) {
      throw new ApiError("Role not found", 404);
    }

    // Count total users with this role
    const countQuery = `
      SELECT COUNT(DISTINCT u.id) AS total
      FROM users u
      JOIN user_roles ur ON u.id = ur.user_id
      WHERE ur.role_id = $1
    `;

    const countResult = await postgres.queryOne(countQuery, [roleId]);
    const total = parseInt(countResult.total);

    // Get users with this role
    const usersQuery = `
      SELECT u.id, u.email, u.first_name, u.last_name, 
             u.is_active, u.is_email_verified, u.created_at
      FROM users u
      JOIN user_roles ur ON u.id = ur.user_id
      WHERE ur.role_id = $1
      ORDER BY u.created_at DESC
      LIMIT $2 OFFSET $3
    `;

    const users = await postgres.queryMany(usersQuery, [roleId, limit, offset]);

    // Pagination info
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
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error getting users with role ${roleId}:`, error);
    throw new ApiError("Failed to get users with role", 500);
  }
};

/**
 * Set up default system roles
 * @returns {Promise<boolean>} Success status
 */
const setupDefaultRoles = async () => {
  try {
    return await postgres.transaction(async (client) => {
      // Define system roles
      const systemRoles = [
        {
          name: "admin",
          description: "Administrator with full system access",
          permissions: ["*:*"], // Wildcard for all permissions
          isSystem: true,
          isDefault: false,
        },
        {
          name: "user",
          description: "Regular user with basic access",
          permissions: ["users:read-self", "users:update-self"],
          isSystem: true,
          isDefault: true,
        },
        {
          name: "guest",
          description: "Limited access for unauthenticated users",
          permissions: ["auth:login", "auth:register"],
          isSystem: true,
          isDefault: false,
        },
      ];

      // Create or update each system role
      for (const roleData of systemRoles) {
        // Check if role already exists
        const existingRole = await client.queryOne(
          "SELECT id FROM roles WHERE name = $1",
          [roleData.name]
        );

        if (existingRole) {
          // Update the existing role
          await client.query(
            `UPDATE roles 
             SET description = $1, 
                 permissions = $2, 
                 is_system = $3, 
                 is_default = $4,
                 updated_at = NOW()
             WHERE id = $5`,
            [
              roleData.description,
              JSON.stringify(roleData.permissions),
              roleData.isSystem,
              roleData.isDefault,
              existingRole.id,
            ]
          );

          // Clear role cache
          if (redis.isConnected) {
            await redis.del(`role:${existingRole.id}`);
            await redis.del(`role:${existingRole.id}:permissions`);
          }
        } else {
          // Create new role
          await client.query(
            `INSERT INTO roles (
              id, name, description, permissions, 
              is_default, is_system, metadata
            ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [
              uuidv4(),
              roleData.name,
              roleData.description,
              JSON.stringify(roleData.permissions),
              roleData.isDefault,
              roleData.isSystem,
              {},
            ]
          );
        }
      }

      logger.info("Default system roles setup completed");
      return true;
    });
  } catch (error) {
    logger.error("Error setting up default roles:", error);
    throw new ApiError("Failed to set up default roles", 500);
  }
};

/**
 * Check if a role has a specific permission
 * @param {string} roleId - Role ID
 * @param {string} permission - Permission to check
 * @returns {Promise<boolean>} True if role has permission
 */
const roleHasPermission = async (roleId, permission) => {
  try {
    // Get all permissions for the role
    const permissions = await getRolePermissions(roleId);

    // Check for direct match
    if (permissions.includes(permission)) {
      return true;
    }

    // Check for wildcard permissions
    // Format: resource:action
    const [resource, action] = permission.split(":");

    // Check for full wildcard
    if (permissions.includes("*:*")) {
      return true;
    }

    // Check for resource wildcard
    if (permissions.includes(`${resource}:*`)) {
      return true;
    }

    // Check for action wildcard
    if (permissions.includes(`*:${action}`)) {
      return true;
    }

    return false;
  } catch (error) {
    logger.error(
      `Error checking if role ${roleId} has permission ${permission}:`,
      error
    );
    throw new ApiError("Failed to check role permission", 500);
  }
};

/**
 * Get roles hierarchy for a specific role
 * @param {string} roleId - Role ID
 * @returns {Promise<Array>} Hierarchy of parent roles
 */
const getRoleHierarchy = async (roleId) => {
  try {
    // Get role with parent
    const role = await postgres.queryOne(
      "SELECT id, name, parent_role_id FROM roles WHERE id = $1",
      [roleId]
    );

    if (!role) {
      return [];
    }

    const hierarchy = [{ id: role.id, name: role.name }];

    // If no parent, return just this role
    if (!role.parent_role_id) {
      return hierarchy;
    }

    // Get parent hierarchy recursively
    const parentHierarchy = await getRoleHierarchy(role.parent_role_id);

    // Return combined hierarchy
    return [...hierarchy, ...parentHierarchy];
  } catch (error) {
    logger.error(`Error getting role hierarchy for ${roleId}:`, error);
    throw new ApiError("Failed to get role hierarchy", 500);
  }
};

/**
 * Check if a role is a descendant of another role
 * @param {string} roleId - Role ID to check
 * @param {string} ancestorRoleId - Potential ancestor role ID
 * @returns {Promise<boolean>} True if roleId is a descendant of ancestorRoleId
 */
const isRoleDescendantOf = async (roleId, ancestorRoleId) => {
  try {
    // If roles are the same, return false (not a descendant of itself)
    if (roleId === ancestorRoleId) {
      return false;
    }

    // Get the role's parent
    const role = await postgres.queryOne(
      "SELECT parent_role_id FROM roles WHERE id = $1",
      [roleId]
    );

    if (!role || !role.parent_role_id) {
      return false;
    }

    // If parent is the ancestor, return true
    if (role.parent_role_id === ancestorRoleId) {
      return true;
    }

    // Recursively check the parent
    return await isRoleDescendantOf(role.parent_role_id, ancestorRoleId);
  } catch (error) {
    logger.error(
      `Error checking if role ${roleId} is descendant of ${ancestorRoleId}:`,
      error
    );
    throw new ApiError("Failed to check role relationship", 500);
  }
};

/**
 * Get all available permissions in the system
 * @returns {Promise<Array>} Array of available permissions
 */
const getAllPermissions = async () => {
  try {
    // Define the available permissions categorized by resource
    return {
      users: [
        "users:create",
        "users:read",
        "users:read-self",
        "users:update",
        "users:update-self",
        "users:delete",
        "users:list",
      ],
      roles: [
        "roles:create",
        "roles:read",
        "roles:update",
        "roles:delete",
        "roles:list",
        "roles:assign",
      ],
      auth: [
        "auth:login",
        "auth:logout",
        "auth:refresh",
        "auth:register",
        "auth:reset-password",
        "auth:verify-email",
      ],
      system: [
        "system:settings",
        "system:logs",
        "system:stats",
        "system:admin",
      ],
    };
  } catch (error) {
    logger.error("Error getting all permissions:", error);
    throw new ApiError("Failed to get permissions", 500);
  }
};

/**
 * Get all user roles
 * @param {string} userId - User ID
 * @returns {Promise<Array>} Array of user's roles
 */
const getUserRoles = async (userId) => {
  try {
    // Get user roles
    const roleMappings = await postgres.queryMany(
      `SELECT r.id, r.name, r.description, r.permissions, r.is_default, r.is_system
       FROM roles r
       JOIN user_roles ur ON r.id = ur.role_id
       WHERE ur.user_id = $1
       ORDER BY r.created_at ASC`,
      [userId]
    );

    // Map roles
    return roleMappings.map(mapRoleRecord);
  } catch (error) {
    logger.error(`Error getting roles for user ${userId}:`, error);
    throw new ApiError("Failed to get user roles", 500);
  }
};

/**
 * Set parent role for a role
 * @param {string} roleId - Role ID
 * @param {string} parentRoleId - Parent role ID
 * @returns {Promise<Object>} Updated role
 */
const setParentRole = async (roleId, parentRoleId) => {
  try {
    return await postgres.transaction(async (client) => {
      // Check if role exists
      const role = await client.queryOne(
        "SELECT id, is_system FROM roles WHERE id = $1",
        [roleId]
      );

      if (!role) {
        throw new ApiError("Role not found", 404);
      }

      // Prevent changes to system roles
      if (role.is_system) {
        throw new ApiError(
          "Cannot change parent for system roles",
          403,
          "SYSTEM_ROLE_PROTECTED"
        );
      }

      // Validate parent role exists, if not null
      if (parentRoleId) {
        const parentRole = await client.queryOne(
          "SELECT id FROM roles WHERE id = $1",
          [parentRoleId]
        );

        if (!parentRole) {
          throw new ApiError("Parent role not found", 404);
        }

        // Check for circular dependency
        if (await isRoleDescendantOf(parentRoleId, roleId)) {
          throw new ApiError(
            "Circular dependency detected - parent role is a descendant of this role",
            400,
            "CIRCULAR_ROLE_DEPENDENCY"
          );
        }
      }

      // Update role
      await client.query(
        `UPDATE roles 
         SET parent_role_id = $1,
             updated_at = NOW()
         WHERE id = $2`,
        [parentRoleId, roleId]
      );

      // Clear role cache
      if (redis.isConnected) {
        await redis.del(`role:${roleId}`);
        await redis.del(`role:${roleId}:permissions`);
      }

      // Get updated role
      return await getRoleById(roleId, client);
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    logger.error(`Error setting parent role for ${roleId}:`, error);
    throw new ApiError("Failed to set parent role", 500);
  }
};

/**
 * Get child roles for a role
 * @param {string} roleId - Role ID
 * @returns {Promise<Array>} Array of child roles
 */
const getChildRoles = async (roleId) => {
  try {
    // Get direct child roles
    const childRoles = await postgres.queryMany(
      `SELECT id, name, description, permissions, is_default, is_system,
              parent_role_id, metadata, created_at, updated_at
       FROM roles
       WHERE parent_role_id = $1
       ORDER BY created_at ASC`,
      [roleId]
    );

    // Map roles
    return childRoles.map(mapRoleRecord);
  } catch (error) {
    logger.error(`Error getting child roles for ${roleId}:`, error);
    throw new ApiError("Failed to get child roles", 500);
  }
};

/**
 * Clear all roles cache
 * @returns {Promise<boolean>} Success status
 */
const clearRolesCache = async () => {
  if (!redis.isConnected && !redis.isFallbackActive) {
    return false;
  }

  try {
    // Get all role cache keys
    const roleKeys = await redis.client.keys("role:*");

    if (roleKeys.length > 0) {
      // Delete all role cache keys
      await Promise.all(roleKeys.map((key) => redis.del(key)));
    }

    return true;
  } catch (error) {
    logger.error("Error clearing roles cache:", error);
    return false;
  }
};

module.exports = {
  createRole,
  getRoleById,
  getRoleByName,
  updateRole,
  deleteRole,
  getRolePermissions,
  getAllRoles,
  addPermissionsToRole,
  removePermissionsFromRole,
  assignRoleToUser,
  removeRoleFromUser,
  getUsersWithRole,
  setupDefaultRoles,
  roleHasPermission,
  getRoleHierarchy,
  isRoleDescendantOf,
  getAllPermissions,
  getUserRoles,
  setParentRole,
  getChildRoles,
  clearRolesCache,
  // Helper functions
  mapRoleRecord,
  validateRoleName,
  validatePermissions,
};
