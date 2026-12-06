const express = require('express');
const cors = require('cors');
const errorhandler = require('errorhandler');
const notes = require('./notes');

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));
app.use('/notes', notes);
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use(errorhandler());

module.exports = app;
