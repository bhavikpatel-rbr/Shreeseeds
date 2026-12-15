// Uploaded photos are served at /uploads/<name> by src/app/uploads/[name]/route.js.
// They are stored in a folder on this computer, or in Vercel Blob when the site runs
// on Vercel (BLOB_READ_WRITE_TOKEN is set), because Vercel does not keep files on disk.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// The live site keeps photos outside the code folder (UPLOAD_DIR in live.env).
export const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');
export const USE_BLOB = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const BLOB_PREFIX = 'uploads/';
// 4 MB: Vercel accepts request bodies up to 4.5 MB.
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const blob = () => import('@vercel/blob');
export const BUILT_IN_IMAGES = ['/hero_field.png', '/cotton_crop.png', '/castor_crop.png', '/cumin_crop.png', '/lab_research.png', '/shree-seeds-logo.png', '/logoshreeseed.png'];

// Only real raster images, recognised by their first bytes (never trust the browser's type).
// SVG is not allowed: it can carry scripts.
const SIGNATURES = [
  { ext: 'png', type: 'image/png', test: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  { ext: 'jpg', type: 'image/jpeg', test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { ext: 'gif', type: 'image/gif', test: (b) => b.subarray(0, 4).toString('ascii') === 'GIF8' },
  { ext: 'webp', type: 'image/webp', test: (b) => b.subarray(0, 4).toString('ascii') === 'RIFF' && b.subarray(8, 12).toString('ascii') === 'WEBP' },
  { ext: 'avif', type: 'image/avif', test: (b) => b.subarray(4, 12).toString('ascii').startsWith('ftypavi') },
];
export const TYPE_BY_EXT = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif' };
export const SAFE_NAME = /^[a-z0-9][a-z0-9-]{0,80}\.(png|jpg|gif|webp|avif)$/;

export async function listUploads() {
  if (USE_BLOB) {
    const { list } = await blob();
    const files = [];
    let cursor;
    do {
      const page = await list({ prefix: BLOB_PREFIX, cursor, limit: 1000 });
      for (const b of page.blobs) {
        const name = b.pathname.slice(BLOB_PREFIX.length);
        if (SAFE_NAME.test(name)) files.push({ name, url: `/uploads/${name}`, size: b.size, uploadedAt: new Date(b.uploadedAt).toISOString() });
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return files.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  }
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const names = (await fs.readdir(UPLOAD_DIR)).filter((n) => SAFE_NAME.test(n));
  const files = await Promise.all(names.map(async (name) => {
    const stat = await fs.stat(path.join(UPLOAD_DIR, name));
    return { name, url: `/uploads/${name}`, size: stat.size, uploadedAt: stat.mtime.toISOString() };
  }));
  return files.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
}

export async function saveUpload(file) {
  if (!file || typeof file.arrayBuffer !== 'function') throw new Error('No file received.');
  if (file.size > MAX_UPLOAD_BYTES) throw new Error(`"${file.name}" is larger than ${MAX_UPLOAD_BYTES / 1024 / 1024} MB.`);
  const buf = Buffer.from(await file.arrayBuffer());
  const kind = SIGNATURES.find((s) => s.test(buf));
  if (!kind) throw new Error(`"${file.name}" is not a PNG, JPG, WebP, GIF or AVIF image.`);

  const base = path.parse(String(file.name || 'photo')).name.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 50) || 'photo';
  const name = `${base}-${crypto.randomBytes(3).toString('hex')}.${kind.ext}`;
  if (USE_BLOB) {
    const { put } = await blob();
    await put(BLOB_PREFIX + name, buf, { access: 'public', addRandomSuffix: false, contentType: kind.type, cacheControlMaxAge: 31536000 });
  } else {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, name), buf, { flag: 'wx' });
  }
  return { name, url: `/uploads/${name}`, size: buf.length };
}

export async function deleteUpload(name) {
  if (!SAFE_NAME.test(name)) throw new Error('Invalid file name.');
  if (USE_BLOB) {
    const { head, del } = await blob();
    await del((await head(BLOB_PREFIX + name)).url);
    return;
  }
  await fs.unlink(path.join(UPLOAD_DIR, name));
}

/** The photo's bytes as a stream, or null when it does not exist. */
export async function readUpload(name) {
  if (!SAFE_NAME.test(name)) return null;
  try {
    if (USE_BLOB) {
      const { head } = await blob();
      const res = await fetch((await head(BLOB_PREFIX + name)).url);
      return res.ok ? res.body : null;
    }
    return await fs.readFile(path.join(UPLOAD_DIR, name));
  } catch {
    return null;
  }
}
