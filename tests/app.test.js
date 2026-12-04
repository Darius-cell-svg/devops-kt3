const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
  it('returns "KT3 App"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('WRONG_TEXT');
  });
});

describe('GET /health', () => {
  it('returns JSON {status: "ok"}', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
