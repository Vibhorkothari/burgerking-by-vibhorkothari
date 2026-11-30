# Burger King by Vibhor Kothari — smash landing demo

**Theming:** defaults live in [`client/src/config/default-site.ts`](client/src/config/default-site.ts) (copy, cities, nav, SEO, asset paths, palette). [`getSiteConfig()`](client/src/config/get-site-config.ts) merges optional `NEXT_PUBLIC_*` overrides — use **`client/.env`** for the Next app (see [`.env.example`](.env.example)). At runtime, [`buildThemeCss`](client/src/config/theme-css.ts) injects `:root` variables (same names as `client/src/app/globals.css` `@theme`). Client sections use `useSite()` from [`SiteProvider`](client/src/components/SiteProvider.tsx) in `client/src/app/layout.tsx`. [`client/src/lib/brand.ts`](client/src/lib/brand.ts) re-exports a build-time snapshot.

**Layout:** Next.js app lives in [`client/`](client/); API in [`server/`](server/).

**Current look:** warm cream paper, brick-red brand, gold accents (defaults in `default-site.ts`). **Animations are unchanged** (GSAP, ScrollTrigger, stickers, custom cursor).

## Backend (Node.js + MongoDB)

The REST API lives in [`server/`](server/) (Express, Mongoose). It exposes:

| Method | Path | Description |
|--------|------|--------------|
| `GET` | `/health` | Liveness |
| `GET` | `/menu` | Active menu items |
| `GET` | `/spices` | Active spice products |
| `POST` | `/contact` | JSON body `{ name, email, message }` → saved in MongoDB |

**Local setup**

1. Copy env: [`.env.example`](.env.example) → **`client/.env`** (Next / public vars) and [`server/env.example`](server/env.example) → **`server/.env`** (API + `MONGODB_URI`).
2. Install dependencies:

   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```

3. Start MongoDB, e.g. `npm run db:up` (uses [`docker-compose.yml`](docker-compose.yml)) or your own cluster URI in `server/.env`.
4. Seed the database: `npm run db:seed` (if Mongo just started, wait a few seconds and run again if it errors). Or one shot: `npm run setup` (starts Docker Mongo then seeds).
5. Run **Next + API** from the repo root:

   ```bash
   npm run dev
   ```

   - Site: [http://localhost:3000](http://localhost:3000)  
   - API: [http://127.0.0.1:4000/health](http://127.0.0.1:4000/health)

`npm run start` runs the Next production server only. After `npm run build` (and `npm install --prefix server`), run **Next + API** together with `npm run start:all`.

`API_URL` / `NEXT_PUBLIC_API_URL` (see `.env.example`) must point at the API if it is not on `127.0.0.1:4000`.

## Getting Started (frontend only)

```bash
npm install --prefix client
npm run dev:web
```

Open [http://localhost:3000](http://localhost:3000). Menu, spices, and contact pages need the API + MongoDB for full data (see above).

Fonts load via [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (Modak, Mouse Memoirs).

## Deploy on Vercel

Set the project **Root Directory** to `client` and mirror your `client/.env` variables in the Vercel dashboard. See [Next.js deployment](https://nextjs.org/docs/app/building-your-application/deploying).
