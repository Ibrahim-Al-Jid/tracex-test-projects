const express = require('express');
const router = express.Router();

// Demo users only. A real app would check a password hash.
const USERS = { demo: 'demo-password' };

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (USERS[username] !== password) return res.status(401).json({ error: 'bad credentials' });
  req.session.user = username;
  res.json({ ok: true });
});
router.post('/logout', (req, res) => req.session.destroy(() => res.json({ ok: true })));
router.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = router;
