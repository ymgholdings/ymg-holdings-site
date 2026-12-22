# YMG Holdings website

Source for the YMG Holdings Limited Co website: a React/Vite frontend and a Hono/tRPC server with a MySQL-backed holding-company enquiry form.

## What is included

- Home, Companies, About, Contact, Privacy, and a custom not-found route.
- Responsive navigation and YMG vector brand assets.
- Server-validated enquiries for SDVOB subcontracting, investment discussions, partnerships, and general enquiries.
- Rate limiting, a honeypot field, and no public endpoint for listing or administering enquiries.
- SPA fallback routing through the production Hono server.

This repository contains only the YMG Holdings website. Knightsbridge Publishers is linked as an operating company; its manuscript and publishing systems are not part of this repository.

## Requirements

- Node.js 20.19 or newer.
- A MySQL-compatible database and a dedicated `DATABASE_URL`.
- A process manager and HTTPS reverse proxy for production.

## Local setup

```bash
npm install
cp .env.example .env
# Edit .env with the real DATABASE_URL; never commit it.
npm run db:push
npm run check
npm run dev
```

The development server listens on port 3000. `db:push` creates or updates the `holding_enquiries` table. Review Drizzle's proposed changes before running it against any database that already contains other tables.

## Production build

```bash
npm install
npm run check
npm run build
```

The build creates:

- `dist/public`: browser assets.
- `dist/boot.js`: the production Hono server.

Set `NODE_ENV=production`, `DATABASE_URL`, and optionally `PORT` in the runtime environment, then start:

```bash
npm start
```

The server listens on port 3000 by default and serves both `dist/public` and `/api/trpc`. Put it behind the site's HTTPS reverse proxy and preserve the usual forwarding headers.

**Do not deploy `dist/public` as a static-only site.** The Contact form needs `dist/boot.js`, the database connection, and the `/api/trpc` route. A static-only deployment would leave the form unable to submit.

## Enquiry records

Submissions are stored only in `holding_enquiries`; this base site does not send email notifications and includes no public administration interface. Retrieve records through access-controlled database tooling. Each successful submission returns a `YMG-YYYY-XXXXXXXX` reference.

## Production

The site runs on the Netcup server from `/home/claude-ops/ymg-holdings-site` as two containers, `ymgholdings-app` and `ymgholdings-db` (`docker-compose.yml`). The checkout's `.env` holds `DATABASE_URL`, `PORT` and `MYSQL_PASSWORD`; it stays out of git. Caddy proxies ymgholdings.com to `ymgholdings-app:3000`.

Every push to `main` deploys: the GitHub Actions `Deploy` workflow connects with a deploy key that may only run `scripts/deploy.sh`. The script backs up the database to `/home/claude-ops/backups`, saves any hand edits on the server as a patch there, checks out `main`, rebuilds the containers and waits for the site to answer. To deploy by hand, run `scripts/deploy.sh` on the server (`DEPLOY_REF=<branch>` for another branch).

Schema changes are still applied by hand with `npm run db:push` after review.
