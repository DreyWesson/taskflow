/**
 * Role related schemas
 */
module.exports = {
    // Role schemas
    Role: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          format: 'uuid',
          description: 'Role unique identifier'
        },
        name: {
          type: 'string',
          description: 'Role name'
        },
        description: {
          type: 'string',
          description: 'Role description'
        },
        permissions: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'Array of permissions granted by this role'
        },
        isDefault: {
          type: 'boolean',
          description: 'Whether this is the default role for new users'
        },
        isSystem: {
          type: 'boolean',
          description: 'Whether this is a system role that cannot be modified'
        },
        parentRoleId: {
          type: 'string',
          format: 'uuid',
          description: 'Parent role ID for role inheritance'
        },
        metadata: {
          type: 'object',
          description: 'Additional role metadata'
        },
        createdAt: {
          type: 'string',
          format: 'date-time',
          description: 'Role creation timestamp'
        },
        updatedAt: {
          type: 'string',
          format: 'date-time',
          description: 'Role last update timestamp'
        }
      }
    },
    RoleCreate: {
      type: 'object',
      required: ['name'],
      properties: {
        name: {
          type: 'string',
          description: 'Role name'
        },
        description: {
          type: 'string',
          description: 'Role description'
        },
        permissions: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'Array of permissions granted by this role'
        },
        isDefault: {
          type: 'boolean',
          description: 'Whether this is the default role for new users'
        },
        metadata: {
          type: 'object',
          description: 'Additional role metadata'
        }
      }
    },
    RoleUpdate: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Role name'
        },
        description: {
          type: 'string',
          description: 'Role description'
        },
        permissions: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'Array of permissions granted by this role'
        },
        isDefault: {
          type: 'boolean',
          description: 'Whether this is the default role for new users'
        },
        metadata: {
          type: 'object',
          description: 'Additional role metadata'
        }
      }
    },
    RoleId: {
      type: 'object',
      required: ['id'],
      properties: {
        id: {
          type: 'string',
          format: 'uuid',
          description: 'Role unique identifier'
        }
      }
    },
    AllPermissions: {
      type: 'object',
      properties: {
        users: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'User management permissions'
        },
        roles: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'Role management permissions'
        },
        auth: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'Authentication permissions'
        },
        system: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'System management permissions'
        }
      }
    },
    RoleResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        role: {
          $ref: '#/components/schemas/Role'
        }
      }
    },
    RolesResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        roles: {
          type: 'array',
          items: {
            $ref: '#/components/schemas/Role'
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
    PermissionsResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        permissions: {
          type: 'array',
          items: {
            type: 'string'
          }
        }
      }
    }
  };