// One-time setup of C:\ShreeSeedsLive. Safe to run again: it never overwrites
// the live database, photos or secret once they exist.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ENV_FILE, LIVE_ROOT, LOGS, PROJECT, RELEASES, log } from './config.mjs';

for (const dir of [LIVE_ROOT, DATA, path.join(DATA, 'uploads'), path.join(DATA, 'backups'), RELEASES, LOGS]) {
  fs.mkdirSync(dir, { recursive: true });
}

const liveDb = path.join(DATA, 'live.db');
if (!fs.existsSync(ENV_FILE)) {
  fs.writeFileSync(ENV_FILE, [
    '# Settings for the LIVE website only. Keep this file private.',
    `DATABASE_URL="file:${liveDb.replace(/\\/g, '/')}"`,
    `UPLOAD_DIR="${path.join(DATA, 'uploads').replace(/\\/g, '/')}"`,
    `SESSION_SECRET="${crypto.randomBytes(48).toString('base64url')}"`,
    'NODE_ENV="production"',
    'NEXT_TELEMETRY_DISABLED="1"',
    '',
  ].join('\r\n'));
  log('Created live.env with a new secret (live logins are separate from local ones).');
}

// Start the live site from the content edited locally so far, then keep the two apart.
if (!fs.existsSync(liveDb)) {
  const devDb = path.join(PROJECT, 'prisma', 'dev.db');
  if (fs.existsSync(devDb)) {
    fs.copyFileSync(devDb, liveDb);
    const { PrismaClient } = await import('@prisma/client');
    const db = new PrismaClient({ datasourceUrl: `file:${liveDb.replace(/\\/g, '/')}` });
    const { count } = await db.inquiry.deleteMany({});
    await db.$disconnect();
    log(`Live database created from the local content (${count} local inquiries left out).`);
  } else {
    log('No local database found: the first update will create an empty one and fill it with the default content.');
  }
  const src = path.join(PROJECT, 'uploads');
  for (const name of fs.existsSync(src) ? fs.readdirSync(src) : []) {
    if (name !== '.gitkeep') fs.copyFileSync(path.join(src, name), path.join(DATA, 'uploads', name));
  }
}
log(`Live folder ready: ${LIVE_ROOT}`);
