// Shared settings for running the live website from this Windows computer.
// Everything live (database, photos, builds, logs) is kept in LIVE_ROOT,
// outside OneDrive and apart from the local test data in the project folder.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const LIVE_ROOT = 'C:\\ShreeSeedsLive';
export const DATA = path.join(LIVE_ROOT, 'data');
export const RELEASES = path.join(LIVE_ROOT, 'releases');
export const LOGS = path.join(LIVE_ROOT, 'logs');
export const STATE_FILE = path.join(LIVE_ROOT, 'state.json');
export const REQUEST_FILE = path.join(LIVE_ROOT, 'deploy-request.json');
export const HEARTBEAT_FILE = path.join(LIVE_ROOT, 'supervisor.heartbeat');
export const ENV_FILE = path.join(LIVE_ROOT, 'live.env');

export const TUNNEL = 'shreeseeds';
export const HOSTNAME = 'shreeseeds.garix.dpdns.org';
export const PUBLIC_PORT = 9090; // the tunnel always points here
export const SLOT_PORTS = [9091, 9092]; // the app runs on one; updates start on the other
export const KEEP_RELEASES = 3;

export function readJson(file, fallback = null) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}
export function writeJson(file, value) {
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
  fs.renameSync(tmp, file);
}

/** live.env → { KEY: value } (simple KEY="value" lines). */
export function liveEnv() {
  const env = {};
  for (const line of fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?(.*?)"?\s*$/);
    if (m) env[m[1]] = m[2];
  }
  return env;
}

export const stamp = () => new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
export const log = (...a) => console.log(`[${new Date().toLocaleTimeString('en-IN')}]`, ...a);

/** True when the supervisor (GO-LIVE window) wrote its heartbeat in the last 15 s. */
export function supervisorRunning() {
  try { return Date.now() - fs.statSync(HEARTBEAT_FILE).mtimeMs < 15000; } catch { return false; }
}
