const express = require('express');
const cors = require('cors');
const errorhandler = require('errorhandler');

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

app.get('/health', (req, res) => res.json({ ok: true }));
app.get('/vehicles', (req, res) => res.json({ vehicles: [] }));

app.use(errorhandler());

app.listen(3001, () => console.log('api-express listening on 3001'));
