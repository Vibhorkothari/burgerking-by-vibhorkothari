# API (`server/`)

| Command | What it does |
|--------|----------------|
| `npm run dev` | Dev server (watch) |
| `npm run start` | Production |
| `npm run seed` or **`npm run db:seed`** | Load sample menu + spices into MongoDB |
| **`npm run db:up`** | Start Mongo from repo `docker-compose.yml` (same as `npm run db:up` from repo root) |

From **inside `server/`**, use `npm run db:seed` / `npm run db:up`. From the **repo root**, use `npm run db:seed` / `npm run db:up` (those delegate here).

Copy `env.example` → `.env` and set `MONGODB_URI`.
