# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Admin panel (CMS)

The site content lives in a database and is managed from `/admin`.

First-time setup:

1. `npm install` (also generates the Prisma client)
2. Create `.env` and `.env.local` from `.env.example` (set a long random `SESSION_SECRET` and the Super Admin email/password)
3. `npm run db:migrate` - creates the database (`prisma/dev.db`, SQLite for local development)
4. `npm run db:seed` - creates the Super Admin account and copies the current site content into the database
5. `npm run dev`, then open http://localhost:3000/admin

Useful commands:

- `npm run db:seed -- --reset` - replace pages, sections, products and settings with the defaults in `src/content/` (users and inquiries are kept)
- `npm run db:studio` - browse the database
- `npm run admin:password` - set a new password for an admin (asks for the email and the new password, typed hidden). After this, `SUPERADMIN_PASSWORD` in `.env.local` is no longer the login password.

Roles: **Super Admin** (everything, including users and site settings), **Admin** (all content), **Editor** (text and images only).
For production, switch `provider` in `prisma/schema.prisma` to `postgresql` and point `DATABASE_URL` at the hosted database.

## Going live

See [DEPLOY.md](DEPLOY.md) for hosting, domain, HTTPS and backups.

## Live from this Windows computer (free)

- **Shree Seeds - GO LIVE.bat**: starts the live site at https://shreeseeds.garix.dpdns.org (Cloudflare tunnel `shreeseeds`, local port 9090). Keep its window open; the site and tunnel restart by themselves if they crash.
- **Shree Seeds - UPDATE LIVE.bat**: puts the current code live with no downtime.
- Live data (database, photos, daily backups on every update, logs) is in `C:\ShreeSeedsLive`, separate from the local test data. Scripts are in `live/`.
