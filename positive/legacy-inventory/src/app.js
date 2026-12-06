const express = require('express');
const _ = require('lodash');
const items = require('./items');

const app = express();
app.get('/items', (req, res) => {
  const sorted = _.sortBy(items, req.query.by === 'qty' ? 'qty' : 'name');
  res.json(_.map(sorted, (i) => _.pick(i, ['sku', 'name', 'qty'])));
});
app.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;
