/**
 * Common API responses
 */
module.exports = {
    BadRequest: {
      description: 'Bad Request - The request was invalid or cannot be served',
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/ErrorResponse'
          }
        }
      }
    },
    Unauthorized: {
      description: 'Unauthorized - Authentication is required and has failed or not been provided',
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/ErrorResponse'
          }
        }
      }
    },
    Forbidden: {
      description: 'Forbidden - The server understood the request but refuses to authorize it',
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/ErrorResponse'
          }
        }
      }
    },
    NotFound: {
      description: 'Not Found - The requested resource could not be found',
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/ErrorResponse'
          }
        }
      }
    },
    Conflict: {
      description: 'Conflict - The request could not be completed due to a conflict with the current state of the resource',
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/ErrorResponse'
          }
        }
      }
    },
    TooManyRequests: {
      description: 'Too Many Requests - The user has sent too many requests in a given amount of time',
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/ErrorResponse'
          }
        }
      }
    },
    ValidationError: {
      description: 'Validation Error - The request data failed validation',
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/ErrorResponse'
          }
        }
      }
    },
    InternalServerError: {
      description: 'Internal Server Error - An unexpected error occurred on the server',
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/ErrorResponse'
          }
        }
      }
    }
  };