# BMW Models — Dev scaffold

This repository contains a starter scaffold for a BMW models showcase.

What's included:
- Frontend: Vite + React minimal app (in project root `src/`).
- Dev stack: `docker-compose.yml` to run Strapi + Postgres + MinIO for media.

Quick start (requires Docker and Node.js):

1. Install frontend deps:

```bash
npm install
```

2. Start dev backend (Strapi + Postgres + MinIO):

```bash
docker-compose up -d
```

3. Start frontend dev server:

```bash
npm run dev
```

Open `http://localhost:5173` for the frontend and `http://localhost:1337/admin` for Strapi admin (first-run setup).

Notes:
- This is a starting point. Next steps: configure Strapi content-types for `models` and `media`, enable OAuth providers, add upload presets, and connect the frontend API calls.
