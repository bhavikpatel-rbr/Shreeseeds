# Going live — Shree Seeds Tech website + admin panel

The site is a single Next.js app: the public website, the admin panel (`/admin`),
the database (Prisma) and uploaded photos (`/uploads`) all run together.

## 1. Choose hosting

Recommended: **a small Linux VPS** (1 GB RAM is enough) — e.g. Hostinger VPS,
DigitalOcean, AWS Lightsail. It keeps the database file and uploaded photos on
disk, so everything works exactly as it does on your computer.

> Serverless hosts (Vercel, Netlify) do **not** keep files on disk. To use them you
> must switch to PostgreSQL *and* move photo uploads to cloud storage
> (Cloudinary / S3) first.

## 2. Server setup (Ubuntu, once)

```bash
# Node.js 20+ and the process manager
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs nginx
sudo npm install -g pm2

# Get the code (git clone, or upload the project folder without node_modules/.next)
git clone <your-repo-url> /var/www/shreeseeds
cd /var/www/shreeseeds
npm ci
```

## 3. Secrets

Create `.env`:

```
DATABASE_URL="file:./prod.db"
```

Create `.env.local` (never commit it):

```
SESSION_SECRET="<run: openssl rand -base64 48>"
SUPERADMIN_EMAIL="admin@shreeseedstech.com"
SUPERADMIN_NAME="Super Admin"
SUPERADMIN_PASSWORD="<a strong password, only used for the very first login>"
```

## 4. Database, content and build

```bash
npm run db:deploy      # create the database tables
npm run db:seed        # Super Admin + current website content (safe to re-run)
npm run build
pm2 start npm --name shreeseeds -- start
pm2 save && pm2 startup
```

To move the content you already edited on your computer instead of the default
content, copy `prisma/dev.db` to the server as `prisma/prod.db` and the
`uploads/` folder to `/var/www/shreeseeds/uploads/` **before** `npm run db:seed`.

## 5. Domain + HTTPS (nginx)

`/etc/nginx/sites-available/shreeseeds`:

```nginx
server {
  server_name shreeseedstech.com www.shreeseedstech.com;
  client_max_body_size 25m;           # photo uploads
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/shreeseeds /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d shreeseedstech.com -d www.shreeseedstech.com
```

Point the domain's **A record** to the server's IP address first.

## 6. After going live

- Log in at `https://<domain>/admin`, then **My account → Change password**.
- Add your team under **Users & Roles** (Admin / Editor).
- **Backups** (daily): `prisma/prod.db` and the `uploads/` folder.
  Example cron: `0 2 * * * tar czf ~/backup-$(date +\%F).tgz -C /var/www/shreeseeds prisma/prod.db uploads`
- **Updating the code**: `git pull && npm ci && npm run db:deploy && npm run build && pm2 restart shreeseeds`

## Using PostgreSQL instead of SQLite (optional)

1. In `prisma/schema.prisma` change `provider = "sqlite"` to `provider = "postgresql"`.
2. Set `DATABASE_URL="postgresql://user:password@host:5432/shreeseeds"`.
3. Delete `prisma/migrations`, run `npx prisma migrate dev --name init` once locally, commit, then follow step 4.
