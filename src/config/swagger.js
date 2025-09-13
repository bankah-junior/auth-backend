const swaggerJsdoc = require('swagger-jsdoc');
require('dotenv').config();

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Secure Auth API',
      version: '1.0.0',
      description: 'Authentication backend with JWT, validation, and hardening.',
    },
    servers: [{ url: process.env.NODE_ENV == "production" ? process.env.SERVER_ORIGIN : '/'}],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
  },
  apis: ['src/routes/*.js'], // JSDoc scan
};

module.exports = swaggerJsdoc(options);
