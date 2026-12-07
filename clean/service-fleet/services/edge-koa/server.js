const Koa = require('koa');
const cors = require('@koa/cors');

const app = new Koa();
app.use(cors({ origin: 'https://console.fleet.example', credentials: true }));
app.use(async (ctx) => {
  ctx.body = { ok: true, edge: 'cairo-1' };
});

app.listen(3003);
