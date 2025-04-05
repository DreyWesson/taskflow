/**
 * Session and security related schemas
 */
module.exports = {
    Session: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          format: 'uuid',
          description: 'Session ID'
        },
        ipAddress: {
          type: 'string',
          description: 'IP address associated with the session'
        },
        userAgent: {
          type: 'string',
          description: 'User agent associated with the session'
        },
        device: {
          type: 'object',
          description: 'Device information'
        },
        lastActivity: {
          type: 'string',
          format: 'date-time',
          description: 'Last activity timestamp'
        },
        createdAt: {
          type: 'string',
          format: 'date-time',
          description: 'Session creation timestamp'
        },
        expiresAt: {
          type: 'string',
          format: 'date-time',
          description: 'Session expiration timestamp'
        }
      }
    },
    SecurityEvent: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          format: 'uuid',
          description: 'Event ID'
        },
        activityType: {
          type: 'string',
          description: 'Type of security event (e.g., login, logout, password change)'
        },
        ipAddress: {
          type: 'string',
          description: 'IP address associated with the event'
        },
        userAgent: {
          type: 'string',
          description: 'User agent associated with the event'
        },
        success: {
          type: 'boolean',
          description: 'Whether the action was successful'
        },
        details: {
          type: 'object',
          description: 'Additional event details'
        },
        createdAt: {
          type: 'string',
          format: 'date-time',
          description: 'Event timestamp'
        }
      }
    },
    SessionsResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        sessions: {
          type: 'array',
          items: {
            $ref: '#/components/schemas/Session'
          }
        }
      }
    },
    SecurityEventsResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        events: {
          type: 'array',
          items: {
            $ref: '#/components/schemas/SecurityEvent'
          }
        }
      }
    },
    HealthResponse: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['ok', 'ready', 'alive', 'healthy', 'unhealthy', 'not ready'],
          description: 'Health status'
        },
        timestamp: {
          type: 'string',
          format: 'date-time',
          description: 'Current timestamp'
        },
        checks: {
          type: 'object',
          properties: {
            postgres: {
              type: 'boolean',
              description: 'PostgreSQL connection status'
            },
            redis: {
              type: 'boolean',
              description: 'Redis connection status'
            }
          }
        }
      }
    }
  };