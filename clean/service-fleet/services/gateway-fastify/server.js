const Fastify = require('fastify');
const cors = require('@fastify/cors');

const app = Fastify({ logger: true });
app.register(cors, { origin: 'https://console.fleet.example', credentials: true });

app.get('/health', async () => ({ ok: true }));
app.get('/routes', async () => ({ routes: [] }));

app.listen({ port: 3002, host: '0.0.0.0' });
