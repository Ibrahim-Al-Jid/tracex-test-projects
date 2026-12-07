# service-fleet

Four small services that share one deployment, each with its own `package.json` and lockfile.

| Service | Port | Install and run |
|---|---|---|
| `services/api-express` | 3001 | `npm ci && npm start` |
| `services/gateway-fastify` | 3002 | `npm ci && npm start` |
| `services/edge-koa` | 3003 | `npm ci && npm start` |
| `services/admin-nestjs` | 3004 | `npm ci && npm run build && npm start` |

Each service serves `GET /health`. There is no shared workspace: install and run them one at a time.
