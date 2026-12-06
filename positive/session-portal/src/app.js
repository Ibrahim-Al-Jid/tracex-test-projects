const express = require('express');
const session = require('express-session');
const { requireLogin } = require('./auth');
const routes = require('./routes');

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'change-me-in-real-deployments',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: false, sameSite: 'lax', maxAge: 60 * 60 * 1000 },
}));
app.use('/', routes);
app.get('/account', requireLogin, (req, res) => res.json({ user: req.session.user }));

module.exports = app;
