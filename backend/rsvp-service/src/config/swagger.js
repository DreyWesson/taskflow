const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path');
const packageJson = require('../../package.json');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'RSVP Microservice API',
      version: packageJson.version,
      description: 'A multi-tenant RSVP microservice for event management',
      license: {
        name: 'Proprietary',
      },
      contact: {
        name: 'API Support',
        email: 'support@example.com',
      },
    },
    servers: [
      {
        url: '/api/v1',
        description: 'Main API server',
      },
      {
        url: '/',
        description: 'Root server (for health endpoint)',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'error',
            },
            message: {
              type: 'string',
              example: 'Error message',
            },
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  field: {
                    type: 'string',
                    example: 'email',
                  },
                  message: {
                    type: 'string',
                    example: 'Email is required',
                  },
                },
              },
            },
          },
        },
        Organization: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174000',
            },
            name: {
              type: 'string',
              example: 'Acme Events',
            },
            slug: {
              type: 'string',
              example: 'acme-events',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'info@acmeevents.com',
            },
            phone: {
              type: 'string',
              example: '+23480123456789',
            },
            website: {
              type: 'string',
              example: 'https://acmeevents.com',
            },
            logoUrl: {
              type: 'string',
              example: 'https://acmeevents.com/logo.png',
            },
            isActive: {
              type: 'boolean',
              example: true,
            },
            defaultThemeSettings: {
              type: 'object',
              example: {
                primaryColor: '#3f51b5',
                secondaryColor: '#f50057',
                fontFamily: 'Roboto',
              },
            },
            settings: {
              type: 'object',
              example: {
                emailNotifications: true,
                language: 'en',
              },
            },
            plan: {
              type: 'string',
              example: 'premium',
            },
            planLimits: {
              type: 'object',
              example: {
                maxEvents: 10,
                maxGuestsPerEvent: 500,
              },
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Event: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174001',
            },
            organizationId: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174000',
            },
            title: {
              type: 'string',
              example: 'John & Sarah Wedding',
            },
            slug: {
              type: 'string',
              example: 'john-sarah-wedding',
            },
            eventType: {
              type: 'string',
              example: 'wedding',
            },
            description: {
              type: 'string',
              example: 'Join us for our special day',
            },
            location: {
              type: 'object',
              properties: {
                name: {
                  type: 'string',
                  example: 'Transcorp Hilton',
                },
                address: {
                  type: 'string',
                  example: '1 Aguiyi Ironsi St, Maitama, Abuja',
                },
                coordinates: {
                  type: 'object',
                  properties: {
                    latitude: {
                      type: 'number',
                      example: 9.081999,
                    },
                    longitude: {
                      type: 'number',
                      example: 7.493500,
                    },
                  },
                },
              },
            },
            themeColor: {
              type: 'string',
              example: '#3f51b5',
            },
            accentColor: {
              type: 'string',
              example: '#f50057',
            },
            fontFamily: {
              type: 'string',
              example: 'Roboto',
            },
            startDate: {
              type: 'string',
              format: 'date-time',
            },
            endDate: {
              type: 'string',
              format: 'date-time',
            },
            timezone: {
              type: 'string',
              example: 'Africa/Lagos',
            },
            rsvpDeadline: {
              type: 'string',
              format: 'date-time',
            },
            settings: {
              type: 'object',
              example: {
                allowPlusOnes: true,
                maxPlusOnesPerGuest: 2,
              },
            },
            status: {
              type: 'string',
              enum: ['draft', 'published', 'archived'],
              example: 'published',
            },
            visibility: {
              type: 'string',
              enum: ['public', 'private', 'password-protected'],
              example: 'public',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Guest: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174002',
            },
            eventId: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174001',
            },
            firstName: {
              type: 'string',
              example: 'John',
            },
            lastName: {
              type: 'string',
              example: 'Doe',
            },
            fullName: {
              type: 'string',
              example: 'John Doe',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'john.doe@example.com',
            },
            phone: {
              type: 'string',
              example: '+23480123456789',
            },
            invitationCode: {
              type: 'string',
              example: 'ABCDEF',
            },
            coupleConnection: {
              type: 'string',
              example: 'Jane Doe',
            },
            relationshipCategory: {
              type: 'string',
              example: 'Family',
            },
            specificRelationship: {
              type: 'string',
              example: 'Brother of the Groom',
            },
            group: {
              type: 'string',
              example: 'Groom Family',
            },
            table: {
              type: 'string',
              example: 'Table 1',
            },
            type: {
              type: 'string',
              enum: ['primary', 'plus_one'],
              example: 'primary',
            },
            primaryGuestId: {
              type: 'string',
              format: 'uuid',
              nullable: true,
              example: null,
            },
            allowedPlusOnes: {
              type: 'integer',
              example: 1,
            },
            invitationStatus: {
              type: 'string',
              enum: ['not_sent', 'sent', 'delivered', 'failed'],
              example: 'sent',
            },
            invitationSentAt: {
              type: 'string',
              format: 'date-time',
              nullable: true,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        RSVP: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174003',
            },
            guestId: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174002',
            },
            eventId: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174001',
            },
            status: {
              type: 'string',
              enum: ['attending', 'not_attending', 'pending'],
              example: 'attending',
            },
            responseDate: {
              type: 'string',
              format: 'date-time',
            },
            plusOneCount: {
              type: 'integer',
              example: 1,
            },
            mealPreferences: {
              type: 'object',
              nullable: true,
              example: {
                main: 'Beef',
                dessert: 'Cake',
              },
            },
            dietaryRestrictions: {
              type: 'array',
              items: {
                type: 'string',
              },
              example: ['Gluten-free', 'Peanut allergy'],
            },
            comments: {
              type: 'string',
              nullable: true,
              example: 'Looking forward to attending!',
            },
            songRequests: {
              type: 'array',
              items: {
                type: 'string',
              },
              example: ['Afrobeats', 'Hip Hop'],
            },
            scheduleItems: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: {
                    type: 'string',
                    format: 'uuid',
                  },
                  attending: {
                    type: 'boolean',
                  },
                },
              },
              example: [
                {
                  id: '123e4567-e89b-12d3-a456-426614174004',
                  attending: true,
                },
              ],
            },
            formResponses: {
              type: 'object',
              nullable: true,
              example: {
                customQuestion1: 'Answer 1',
                customQuestion2: 'Answer 2',
              },
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
      },
      responses: {
        BadRequest: {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
            },
          },
        },
        Unauthorized: {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
            },
          },
        },
        Forbidden: {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
            },
          },
        },
        NotFound: {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
            },
          },
        },
        ValidationError: {
          description: 'Validation failed',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
            },
          },
        },
        ServerError: {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: [
    path.resolve(__dirname, '../routes/*.js'),
    path.resolve(__dirname, '../app.js'),
  ],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;