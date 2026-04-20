# Deployment notes

## Environment variables (server)

- `MONGODB_URI` — MongoDB connection string (Atlas recommended for production).
- `JWT_SECRET` — long random string; never commit to git.
- `CLIENT_URL` — origin of the React app (for CORS), e.g. `https://your-app.vercel.app`.

## Suggested layout

- **API**: Deploy `server/` to Render, Railway, Fly.io, or similar Node host. Set env vars on the platform.
- **Client**: Build `client` with `npm run build` and deploy `client/dist` to Vercel/Netlify/static hosting.
- **MongoDB Atlas**: Create a cluster, whitelist API server IPs or use `0.0.0.0/0` for serverless (with strong auth).

## Build client

```bash
cd client && npm run build
```

Point production API URL: either use same-origin reverse proxy or set `VITE_API_URL` and configure `client` axios base URL (not set in this scaffold; dev uses Vite proxy).

## Backups

- Enable Atlas continuous backup or periodic `mongodump` for production databases.
