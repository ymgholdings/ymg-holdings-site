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

## Deployment handoff for Claude

1. Pull the `main` branch of `ymgholdings/ymg-holdings-site` on the deployment host.
2. Confirm Node.js 20.19+ and provision or select the MySQL database.
3. Configure the real `DATABASE_URL` outside version control.
4. Run `npm install`, review and apply `npm run db:push`, then run `npm run check` and `npm run build`.
5. Start `dist/boot.js` with the production process manager and reverse-proxy the public hostname to its port.
6. Test Home, Companies, About, Contact, Privacy, direct route loads, and a real enquiry submission before switching or confirming production traffic.
7. Verify the database record and then remove only that test record.

The GitHub update does not deploy the website, change DNS, or modify Cloudflare. Publishing remains with Claude.
