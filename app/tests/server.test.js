const request = require('supertest');
const app = require('../server');

describe('Health & Info API', () => {
  test('GET /api/health returns status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body).toHaveProperty('uptime');
  });

  test('GET /api/info returns system info', async () => {
    const res = await request(app).get('/api/info');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('hostname');
    expect(res.body).toHaveProperty('platform');
    expect(res.body).toHaveProperty('nodeVersion');
    expect(res.body).toHaveProperty('memory');
    expect(res.body).toHaveProperty('environment');
  });

  test('GET /api/info memory object has total and free', async () => {
    const res = await request(app).get('/api/info');
    expect(res.body.memory).toHaveProperty('total');
    expect(res.body.memory).toHaveProperty('free');
  });
});
