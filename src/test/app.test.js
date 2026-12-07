const app = require('../app');
const request = require('supertest');

// Test for health check endpoint
describe('GET /api/health', () => {
  it('should return status 200 and a healthy message', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Online');
  });
});

describe('GET /docs.json', () => {
  it('should return the OpenAPI specification', async () => {
    const response = await request(app).get('/docs.json');
    expect(response.status).toBe(200);
    expect(response.body.openapi).toBe('3.0.3');
    expect(response.body.paths).toBeDefined();
  });
});

describe('unmatched routes', () => {
  it('should return a JSON 404 response', async () => {
    const response = await request(app).get('/not-a-route');
    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/application\/json/);
    expect(response.body).toEqual({ error: 'Not found' });
  });
});

describe('Swagger in production', () => {
  it('should not expose Swagger UI or JSON', async () => {
    const originalNodeEnv = process.env.NODE_ENV;
    let productionApp;

    try {
      process.env.NODE_ENV = 'production';
      jest.isolateModules(() => {
        productionApp = require('../app');
      });
    } finally {
      if (originalNodeEnv === undefined) {
        delete process.env.NODE_ENV;
      } else {
        process.env.NODE_ENV = originalNodeEnv;
      }
    }

    const uiResponse = await request(productionApp).get('/docs');
    const jsonResponse = await request(productionApp).get('/docs.json');
    expect(uiResponse.status).toBe(404);
    expect(uiResponse.headers['content-type']).toMatch(/application\/json/);
    expect(jsonResponse.status).toBe(404);
    expect(jsonResponse.headers['content-type']).toMatch(/application\/json/);
  });
});