// Puts the current code from the project folder live.
// 1. copies the code into a new folder under C:\ShreeSeedsLive\releases
// 2. backs up the live database and applies any new database changes
// 3. builds it, then asks the running GO-LIVE window to switch over with no downtime
//    (the new version starts on the spare port; visitors move only once it answers)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {
  DATA, KEEP_RELEASES, PROJECT, RELEASES, REQUEST_FILE, STATE_FILE,
  liveEnv, log, readJson, stamp, supervisorRunning, writeJson,
} from './config.mjs';

const RESULT_FILE = REQUEST_FILE.replace('request', 'result');

function run(label, cmd, args, opts = {}) {
  log(label);
  const r = spawnSync(cmd, args, { stdio: 'inherit', windowsHide: true, ...opts });
  const okCodes = opts.okCodes ?? [0];
  if (!okCodes.includes(r.status)) throw new Error(`${label} failed (exit code ${r.status}).`);
}
const robocopy = (label, from, to, extra) => run(label, 'robocopy', [from, to, ...extra, '/NFL', '/NDL', '/NJH', '/NJS', '/NP', '/R:1', '/W:1', '/MT:16'],
  { okCodes: [0, 1, 2, 3, 4, 5, 6, 7], stdio: ['ignore', 'ignore', 'inherit'] });

async function main() {
  spawnSync(process.execPath, [path.join(PROJECT, 'live', 'setup.mjs')], { stdio: 'inherit' });
  const env = { ...process.env, ...liveEnv() };
  const id = `r-${stamp()}`;
  const dir = path.join(RELEASES, id);
  const node = process.execPath;
  const prismaCli = path.join(dir, 'node_modules', 'prisma', 'build', 'index.js');

  robocopy('Copying the code…', PROJECT, dir, [
    '/E',
    '/XD', path.join(PROJECT, 'node_modules'), path.join(PROJECT, '.next'), path.join(PROJECT, '.git'),
    path.join(PROJECT, 'uploads'), path.join(PROJECT, '.claude'),
    '/XF', '.env', '.env.local', '*.db', '*.db-journal',
  ]);
  robocopy('Copying libraries (node_modules)…', path.join(PROJECT, 'node_modules'), path.join(dir, 'node_modules'), ['/E']);
  run('Preparing the database client…', node, [prismaCli, 'generate'], { cwd: dir, env });

  const liveDb = path.join(DATA, 'live.db');
  if (fs.existsSync(liveDb)) {
    const backups = path.join(DATA, 'backups');
    fs.copyFileSync(liveDb, path.join(backups, `live-${id.slice(2)}.db`));
    const old = fs.readdirSync(backups).filter((f) => f.endsWith('.db')).sort().slice(0, -20);
    old.forEach((f) => fs.rmSync(path.join(backups, f), { force: true }));
    log('Live database backed up.');
  }
  run('Applying database changes…', node, [prismaCli, 'migrate', 'deploy'], { cwd: dir, env });

  // A brand-new empty database gets the default content and the Super Admin from .env.local.
  const { PrismaClient } = await import(new URL(`file:///${path.join(dir, 'node_modules', '@prisma', 'client', 'index.js').replace(/\\/g, '/')}`));
  const db = new PrismaClient({ datasourceUrl: env.DATABASE_URL });
  const users = await db.user.count();
  await db.$disconnect();
  if (!users) {
    run('Adding default content…', node, ['--env-file=.env.local', path.join(dir, 'prisma', 'seed.js')], { cwd: PROJECT, env: { ...env, DATABASE_URL: env.DATABASE_URL } });
  }

  run('Building the website (1–3 minutes)…', node, [path.join(dir, 'node_modules', 'next', 'dist', 'bin', 'next'), 'build'], { cwd: dir, env });

  if (supervisorRunning()) {
    fs.rmSync(RESULT_FILE, { force: true });
    writeJson(REQUEST_FILE, { release: id, at: Date.now() });
    log('Switching the live site to the new version…');
    const until = Date.now() + 5 * 60 * 1000;
    let result = null;
    while (Date.now() < until && !(result = readJson(RESULT_FILE))?.release?.startsWith(id)) {
      await new Promise((r) => setTimeout(r, 1000));
    }
    if (!result) throw new Error('The GO-LIVE window did not answer. The new version is built; close and reopen GO-LIVE to use it.');
    if (!result.ok) throw new Error(`The new version did not start, so the old one stays live: ${result.error}`);
  } else {
    writeJson(STATE_FILE, { ...readJson(STATE_FILE, {}), release: id });
    log('GO-LIVE is not running: the new version will be used when you start it.');
  }

  // Keep the newest few releases (the live one is always kept).
  const active = readJson(STATE_FILE, {}).release;
  const all = fs.readdirSync(RELEASES).filter((n) => n.startsWith('r-')).sort();
  for (const name of all.slice(0, -KEEP_RELEASES)) {
    if (name === active) continue;
    try { fs.rmSync(path.join(RELEASES, name), { recursive: true, force: true }); } catch { /* still in use: next time */ }
  }
  log(`Done. Version ${id} is live.`);
}

main().catch((e) => {
  console.error(`\n✗ ${e.message}\n`);
  process.exitCode = 1;
});
