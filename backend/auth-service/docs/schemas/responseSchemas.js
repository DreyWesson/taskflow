/**
 * Common response schemas used across endpoints
 */
module.exports = {
    SuccessResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
        },
        message: {
          type: 'string',
          description: 'Success message'
        }
      }
    },
    ErrorResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: false,
          description: 'Always false for error responses'
        },
        message: {
          type: 'string',
          description: 'Error message'
        },
        code: {
          type: 'string',
          description: 'Error code'
        },
        errors: {
          type: 'object',
          description: 'Validation errors by field'
        }
      }
    },
    PaginatedResponse: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
          description: 'Whether the operation was successful'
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
    }
  };