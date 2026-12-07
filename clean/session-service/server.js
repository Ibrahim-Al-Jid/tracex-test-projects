const express = require('express');
const session = require('express-session');
const config = require('./config/aws');

if (!config.sessionSecret) {
  throw new Error('SESSION_SECRET is not set');
}

const app = express();
app.set('trust proxy', 1);
app.use(express.json());

app.use(session({
  name: 'portal.sid',
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: true, httpOnly: true, sameSite: 'lax', maxAge: 3600000 },
}));

app.get('/health', (req, res) => res.json({ ok: true }));

app.post('/login', (req, res) => {
  req.session.user = String(req.body.user || 'anonymous');
  res.json({ user: req.session.user });
});

app.get('/me', (req, res) => res.json({ user: req.session.user || null }));

app.listen(3000, () => console.log('session-service listening on 3000'));
