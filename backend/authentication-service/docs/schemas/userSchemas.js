/**
 * User related schemas
 */
module.exports = {
    // User schemas
    User: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          format: 'uuid',
          description: 'User unique identifier'
        },
        email: {
          type: 'string',
          format: 'email',
          description: 'User email address'
        },
        firstName: {
          type: 'string',
          description: 'User first name'
        },
        lastName: {
          type: 'string',
          description: 'User last name'
        },
        fullName: {
          type: 'string',
          description: 'User full name (first + last)'
        },
        isActive: {
          type: 'boolean',
          description: 'Whether the user account is active'
        },
        isEmailVerified: {
          type: 'boolean',
          description: 'Whether the user email has been verified'
        },
        mfaEnabled: {
          type: 'boolean',
          description: 'Whether multi-factor authentication is enabled'
        },
        lastLoginAt: {
          type: 'string',
          format: 'date-time',
          description: 'Last login timestamp'
        },
        createdAt: {
          type: 'string',
          format: 'date-time',
          description: 'Account creation timestamp'
        },
        updatedAt: {
          type: 'string',
          format: 'date-time',
          description: 'Account last update timestamp'
        },
        metadata: {
          type: 'object',
          description: 'Additional user metadata'
        },
        roles: {
          type: 'array',
          items: {
            $ref: '#/components/schemas/Role'
          },
          description: 'User roles'
        }
      }
    },
    UserCreate: {
      type: 'object',
      required: ['email', 'password', 'firstName', 'lastName'],
      properties: {
        email: {
          type: 'string',
          format: 'email',
          description: 'User email address'
        },
        password: {
          type: 'string',
          format: 'password',
          description: 'User password'
        },
        firstName: {
          type: 'string',
          description: 'User first name'
        },
        lastName: {
          type: 'string',
          description: 'User last name'
        },
        roleIds: {
          type: 'array',
          items: {
            type: 'string',
            format: 'uuid'
          },
          description: 'Array of role IDs to assign to user'
        },
        isActive: {
          type: 'boolean',
          description: 'Whether the user account is active'
        },
        isEmailVerified: {
          type: 'boolean',
          description: 'Whether the user email has been verified'
        },
        metadata: {
          type: 'object',
          description: 'Additional user metadata'
        }
      }
    },
    UserUpdate: {
      type: 'object',
      properties: {
        firstName: {
          type: 'string',
          description: 'User first name'
        },
        lastName: {
          type: 'string',
          description: 'User last name'
        },
        roleIds: {
          type: 'array',
          items: {
            type: 'string',
            format: 'uuid'
          },
          description: 'Array of role IDs to assign to user'
        },
        isActive: {
          type: 'boolean',
          description: 'Whether the user account is active'
        },
        isEmailVerified: {
          type: 'boolean',
          description: 'Whether the user email has been verified'
        },
        metadata: {
          type: 'object',
          description: 'Additional user metadata'
        }
      }
    },
    UserId: {
      type: 'object',
      required: ['id'],
      properties: {
        id: {
          type: 'string',
          format: 'uuid',
          description: 'User unique identifier'
        }
      }
    },
    UserSearch: {
      type: 'object',
      properties: {
        email: {
          type: 'string',
          description: 'Filter by email (partial match)'
        },
        firstName: {
          type: 'string',
          description: 'Filter by first name (partial match)'
        },
        lastName: {
          type: 'string',
          description: 'Filter by last name (partial match)'
        },
        isActive: {
          type: 'boolean',
          description: 'Filter by active status'
        },
        isEmailVerified: {
          type: 'boolean',
          description: 'Filter by email verification status'
        },
        roleId: {
          type: 'string',
          format: 'uuid',
          description: 'Filter by role ID'
        },
        createdAfter: {
          type: 'string',
          format: 'date-time',
          description: 'Filter by creation date (after)'
        },
        createdBefore: {
          type: 'string',
          format: 'date-time',
          description: 'Filter by creation date (before)'
        }
      }
    },
    UserStats: {
      type: 'object',
      properties: {
        totalUsers: {
          type: 'integer',
          description: 'Total number of users'
        },
        activeUsers: {
          type: 'integer',
          description: 'Number of active users'
        },
        verifiedUsers: {
          type: 'integer',
          description: 'Number of email-verified users'
        },
        mfaEnabledUsers: {
          type: 'integer',
          description: 'Number of users with MFA enabled'
        },
        latestSignup: {
          type: 'string',
          format: 'date-time',
          description: 'Most recent signup timestamp'
        },
        newUsers30Days: {
          type: 'integer',
          description: 'Number of new users in last 30 days'
        }
      }
    },
    UserResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        user: {
          $ref: '#/components/schemas/User'
        }
      }
    },
    UsersResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        users: {
          type: 'array',
          items: {
            $ref: '#/components/schemas/User'
          }
        },
        pagination: {
          type: 'object',
          properties: {
            page: {
              type: 'integer',
              description: 'Current page number'
            },
            limit: {
              type: 'integer',
              description: 'Items per page'
            },
            total: {
              type: 'integer',
              description: 'Total number of items'
            },
            totalPages: {
              type: 'integer',
              description: 'Total number of pages'
            },
            hasNextPage: {
              type: 'boolean',
              description: 'Whether there is a next page'
            },
            hasPrevPage: {
              type: 'boolean',
              description: 'Whether there is a previous page'
            }
          }
        }
      }
    },
    EmailChange: {
      type: 'object',
      required: ['newEmail', 'password'],
      properties: {
        newEmail: {
          type: 'string',
          format: 'email',
          description: 'New email address'
        },
        password: {
          type: 'string',
          format: 'password',
          description: 'Current password for verification'
        }
      }
    }
  };