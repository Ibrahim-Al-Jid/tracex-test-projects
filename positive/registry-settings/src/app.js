const express = require('express');
const crypto = require('crypto');
const ms = require('ms');

const app = express();
app.use(express.json());
const flags = new Map();

app.post('/flags', (req, res) => {
  const id = crypto.randomUUID();
  const ttl = ms('1h');
  flags.set(id, { name: String(req.body.name || ''), on: Boolean(req.body.on), expiresAt: Date.now() + ttl });
  res.status(201).json({ id });
});
app.get('/flags/:id', (req, res) => {
  const f = flags.get(req.params.id);
  return f ? res.json(f) : res.status(404).json({ error: 'not found' });
});

module.exports = app;
