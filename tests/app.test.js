const request = require('supertest');
const app = require('../src/app');

test('GET / returns the app name', async () => {
  const response = await request(app).get('/');
  expect(response.status).toBe(200);
  expect(response.text).toBe('DevOps Final Project');
});

test('GET /health returns ok', async () => {
  const response = await request(app).get('/health');
  expect(response.status).toBe(200);
  expect(response.body).toEqual({ status: 'ok' });
});

test('GET /metrics exports default metrics and counts HTTP requests', async () => {
  const before = await request(app).get('/metrics');
  await request(app).get('/health');
  const after = await request(app).get('/metrics');

  expect(after.status).toBe(200);
  expect(after.headers['content-type']).toMatch(/^text\/plain/);
  expect(after.text).toMatch(/^process_cpu_seconds_total [\d.]+$/m);
  const count = /^http_requests_total (\d+)$/m;
  expect(Number(after.text.match(count)[1])).toBe(Number(before.text.match(count)[1]) + 2);
});
