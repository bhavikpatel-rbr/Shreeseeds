// Runs the live website: started by "Shree Seeds - GO LIVE.bat".
//  • a tiny forwarder on localhost:9090 (the Cloudflare tunnel points here)
//  • the website itself on 9091 or 9092 — restarted automatically if it crashes
//  • the Cloudflare tunnel "shreeseeds" — restarted automatically if it stops
//  • watches for updates from "UPDATE LIVE.bat": starts the new version on the
//    spare port, moves visitors over once it answers, then stops the old one.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import {
  HEARTBEAT_FILE, HOSTNAME, LOGS, PUBLIC_PORT, RELEASES, REQUEST_FILE, SLOT_PORTS,
  STATE_FILE, TUNNEL, liveEnv, log, readJson, writeJson,
} from './config.mjs';

const RESULT_FILE = REQUEST_FILE.replace('request', 'result');
const CLOUDFLARED = 'C:\\Program Files (x86)\\cloudflared\\cloudflared.exe';
let target = null; // { port, release, child }
let switching = false;
let stopping = false;

// ---------- forwarder on :9090 ----------
const BUSY_PAGE = '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="5"><title>Shree Seeds Tech</title>'
  + '<body style="font-family:system-ui;display:grid;place-items:center;height:90vh;color:#0f2a1d"><div style="text-align:center">'
  + '<h2>Shree Seeds Tech</h2><p>The website is starting, please wait a few seconds…</p></div>';

const proxy = http.createServer((req, res) => {
  if (!target) { res.writeHead(503, { 'content-type': 'text/html; charset=utf-8', 'retry-after': '5' }); return res.end(BUSY_PAGE); }
  const up = http.request({ host: '127.0.0.1', port: target.port, path: req.url, method: req.method, headers: req.headers }, (r) => {
    res.writeHead(r.statusCode, r.rawHeaders);
    r.pipe(res);
  });
  up.on('error', () => {
    if (res.headersSent) return res.destroy();
    res.writeHead(503, { 'content-type': 'text/html; charset=utf-8', 'retry-after': '5' });
    res.end(BUSY_PAGE);
  });
  req.pipe(up);
});
proxy.on('upgrade', (req, socket, head) => {
  if (!target) return socket.destroy();
  const up = net.connect(target.port, '127.0.0.1', () => {
    up.write(`${req.method} ${req.url} HTTP/${req.httpVersion}\r\n${Object.entries(req.headers).map(([k, v]) => `${k}: ${v}`).join('\r\n')}\r\n\r\n`);
    up.write(head);
    socket.pipe(up).pipe(socket);
  });
  up.on('error', () => socket.destroy());
  socket.on('error', () => up.destroy());
});

// ---------- the website ----------
function logStream(name) {
  return fs.createWriteStream(path.join(LOGS, `${name}.log`), { flags: 'a' });
}

function startApp(release, port) {
  const dir = path.join(RELEASES, release);
  const out = logStream(`site-${port}`);
  out.write(`\n===== ${new Date().toISOString()} start ${release} on ${port} =====\n`);
  const child = spawn(process.execPath, [path.join(dir, 'node_modules', 'next', 'dist', 'bin', 'next'), 'start', '-p', String(port), '-H', '127.0.0.1'], {
    cwd: dir, env: { ...process.env, ...liveEnv() }, windowsHide: true,
  });
  child.stdout.pipe(out);
  child.stderr.pipe(out);
  return child;
}

async function answers(port, ms) {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    const ok = await new Promise((resolve) => {
      const r = http.get({ host: '127.0.0.1', port, path: '/', timeout: 15000 }, (res) => { res.resume(); resolve(res.statusCode < 500); });
      r.on('error', () => resolve(false));
      r.on('timeout', () => { r.destroy(); resolve(false); });
    });
    if (ok) return true;
    await new Promise((r) => setTimeout(r, 1000));
  }
  return false;
}

/** Keeps the active website running; restarts it when it exits unexpectedly. */
function watch(slot) {
  let fails = 0;
  slot.child.on('exit', function again(code) {
    if (stopping || slot.retired) return;
    fails += 1;
    const wait = Math.min(30, 2 ** Math.min(fails, 5));
    log(`⚠ Website stopped (code ${code}). Restarting in ${wait}s…`);
    setTimeout(() => {
      if (stopping || slot.retired) return;
      slot.child = startApp(slot.release, slot.port);
      slot.child.on('exit', again);
      answers(slot.port, 120000).then((ok) => { if (ok) { fails = 0; log('✓ Website is running again.'); } });
    }, wait * 1000);
  });
}

async function bringUp(release) {
  const port = target?.port === SLOT_PORTS[0] ? SLOT_PORTS[1] : SLOT_PORTS[0];
  log(`Starting version ${release} on port ${port}…`);
  const child = startApp(release, port);
  const ok = await answers(port, 180000);
  if (!ok) { child.kill(); throw new Error(`it did not answer within 3 minutes (see ${path.join(LOGS, `site-${port}.log`)})`); }
  const old = target;
  target = { port, release, child };
  watch(target);
  writeJson(STATE_FILE, { release, port });
  log(`✓ Live: https://${HOSTNAME}  (version ${release})`);
  if (old) {
    old.retired = true;
    setTimeout(() => old.child.kill(), 15000); // let open requests finish
  }
}

// ---------- Cloudflare tunnel ----------
function startTunnel(fails = 0) {
  if (stopping) return;
  const out = logStream('tunnel');
  out.write(`\n===== ${new Date().toISOString()} tunnel start =====\n`);
  const child = spawn(CLOUDFLARED, ['tunnel', '--no-autoupdate', 'run', '--url', `http://localhost:${PUBLIC_PORT}`, TUNNEL], { windowsHide: true });
  const started = Date.now();
  let announced = false;
  const watchLine = (buf) => {
    out.write(buf);
    if (!announced && /Registered tunnel connection/.test(buf)) { announced = true; log('✓ Cloudflare tunnel connected.'); }
  };
  child.stdout.on('data', watchLine);
  child.stderr.on('data', watchLine);
  child.on('exit', (code) => {
    if (stopping) return;
    const next = Date.now() - started > 60000 ? 0 : fails + 1;
    const wait = Math.min(30, 2 ** Math.min(next, 5));
    log(`⚠ Tunnel stopped (code ${code}). Reconnecting in ${wait}s…`);
    setTimeout(() => startTunnel(next), wait * 1000);
  });
  tunnel = child;
}
let tunnel = null;

// ---------- updates from UPDATE LIVE.bat ----------
setInterval(async () => {
  fs.writeFileSync(HEARTBEAT_FILE, String(Date.now()));
  if (switching) return;
  const req = readJson(REQUEST_FILE);
  if (!req) return;
  fs.rmSync(REQUEST_FILE, { force: true });
  switching = true;
  try {
    await bringUp(req.release);
    writeJson(RESULT_FILE, { release: req.release, ok: true });
  } catch (e) {
    log(`✗ Update not applied, the old version stays live: ${e.message}`);
    writeJson(RESULT_FILE, { release: req.release, ok: false, error: e.message });
  } finally {
    switching = false;
  }
}, 2000);

function shutdown() {
  if (stopping) return;
  stopping = true;
  log('Stopping the live website…');
  target?.child.kill();
  tunnel?.kill();
  fs.rmSync(HEARTBEAT_FILE, { force: true });
  setTimeout(() => process.exit(0), 1500);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
process.on('SIGBREAK', shutdown);

// ---------- start ----------
proxy.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    log(`Port ${PUBLIC_PORT} is already in use — the live website is probably already running in another window.`);
    process.exit(3);
  }
  throw e;
});
proxy.listen(PUBLIC_PORT, '127.0.0.1', async () => {
  fs.writeFileSync(HEARTBEAT_FILE, String(Date.now()));
  fs.rmSync(REQUEST_FILE, { force: true });
  const release = readJson(STATE_FILE)?.release;
  if (!release || !fs.existsSync(path.join(RELEASES, release, '.next'))) {
    log('No built version found. Run "Shree Seeds - UPDATE LIVE.bat" first.');
    process.exit(2);
  }
  startTunnel();
  try {
    switching = true;
    await bringUp(release);
  } catch (e) {
    log(`✗ The website did not start: ${e.message}. Retrying in 30s…`);
    setTimeout(() => process.exit(1), 30000); // the .bat loop starts everything again
  } finally {
    switching = false;
  }
});
