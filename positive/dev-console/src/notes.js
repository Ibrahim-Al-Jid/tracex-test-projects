const express = require('express');
const router = express.Router();
const store = [];

router.get('/', (req, res) => res.json(store));
router.post('/', (req, res) => {
  const note = { id: store.length + 1, text: String(req.body.text || '') };
  store.push(note);
  res.status(201).json(note);
});

module.exports = router;
