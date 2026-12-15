// Build command on Vercel (see vercel.json): switches Prisma to the Postgres
// schema, applies database migrations, then builds the site.
import { execSync } from 'node:child_process';

const env = { ...process.env };
// Neon's Vercel integration names: DATABASE_URL (pooled) + DATABASE_URL_UNPOOLED (direct).
env.DATABASE_URL ||= env.POSTGRES_PRISMA_URL || env.POSTGRES_URL;
env.DATABASE_URL_UNPOOLED ||= env.POSTGRES_URL_NON_POOLING || env.DATABASE_URL;
if (!env.DATABASE_URL) {
  console.error('\n✗ No database connected. In Vercel: Storage → connect a Neon Postgres database to this project, then redeploy.\n');
  process.exit(1);
}
const run = (cmd) => execSync(cmd, { stdio: 'inherit', env });
const schema = '--schema prisma/postgres/schema.prisma';
run(`npx prisma generate ${schema}`);
run(`npx prisma migrate deploy ${schema}`);
run('npx next build');
