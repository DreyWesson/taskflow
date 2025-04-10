const swaggerJsdoc = require("swagger-jsdoc");
const config = require("../config");


const swaggerOptions = {
    definition: {
      openapi: "3.0.0",
      info: {
        title: "QR Code Service API",
        version: "1.0.0",
        description:
          "API for generating and validating QR codes for event management",
        contact: {
          name: "API Support",
          email: "support@example.com",
        },
      },
      servers: [
        {
          url: `http://localhost:${config.PORT}`,
          description: "Development server",
        },
        {
          url: "https://api.example.com/qr-service",
          description: "Production server",
        },
      ],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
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
      "./routes/*.js",
      "./models/*.js",
      "./controllers/*.js",
      "./docs/swagger-docs.js",
    ],
  };


const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
