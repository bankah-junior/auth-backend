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