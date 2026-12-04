const express = require('express');
const { Registry, Counter, collectDefaultMetrics } = require('prom-client');

const app = express();
const registry = new Registry();

collectDefaultMetrics({ register: registry });

const httpRequests = new Counter({
  name: 'http_requests_total',
  help: 'Total number of completed HTTP requests',
  registers: [registry]
});

app.use((req, res, next) => {
  res.once('finish', () => httpRequests.inc());
  next();
});

app.get('/', (req, res) => {
  res.send('DevOps Final Project');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/metrics', async (req, res, next) => {
  try {
    res.set('Content-Type', registry.contentType).send(await registry.metrics());
  } catch (error) {
    next(error);
  }
});

module.exports = app;
