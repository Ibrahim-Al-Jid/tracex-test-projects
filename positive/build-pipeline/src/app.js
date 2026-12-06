const express = require('express');
const dayjs = require('dayjs');
const { slugify } = require('local-utils');

const app = express();
app.get('/release/:title', (req, res) => {
  res.json({ slug: slugify(req.params.title), date: dayjs().format('YYYY-MM-DD') });
});
app.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;
