# CRMS — Computer Repair Management System (MERN)

Full-stack implementation for CSE470: MongoDB, Express, React (Vite), Node.js.

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

## Setup

```bash
npm run install:all
cp server/.env.example server/.env
# Edit server/.env if needed (MONGODB_URI, JWT_SECRET)
```

Seed demo users and sample spare parts:

```bash
cd server && npm run seed
```

## Run (development)

From project root:

```bash
npm run dev
```

- API: `http://localhost:5000`
- Client: `http://localhost:5173` (proxies `/api` to the server)

Or run separately:

```bash
cd server && npm run dev
cd client && npm run dev
```

## Demo logins (after seed)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@crms.test | admin123 |
| Customer | customer@crms.test | customer123 |
| Lead tech | lead@crms.test | lead123 |
| Junior tech | junior@crms.test | junior123 |

## Tests

```bash
npm run test
```

## Docs

- [API reference](docs/API.md)
- [Deployment notes](docs/DEPLOYMENT.md)

## Workspace

Open `CSE470.code-workspace` in Cursor/VS Code for one-click project load.
