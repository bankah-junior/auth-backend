const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Secure Auth API',
      version: '1.0.0',
      description: 'Authentication backend with JWT, validation, and hardening.',
    },
    servers: [{ url: '/'}],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
  },
  apis: ['src/routes/*.js'], // JSDoc scan
};

module.exports = swaggerJsdoc(options);
