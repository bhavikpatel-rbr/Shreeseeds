// Uploaded photos live in /uploads (outside /public, so new files work in
// production too) and are served by src/app/uploads/[name]/route.js.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// The live site keeps photos outside the code folder (UPLOAD_DIR in live.env).
export const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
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
  if (file.size > MAX_UPLOAD_BYTES) throw new Error(`"${file.name}" is larger than 5 MB.`);
  const buf = Buffer.from(await file.arrayBuffer());
  const kind = SIGNATURES.find((s) => s.test(buf));
  if (!kind) throw new Error(`"${file.name}" is not a PNG, JPG, WebP, GIF or AVIF image.`);

  const base = path.parse(String(file.name || 'photo')).name.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 50) || 'photo';
  const name = `${base}-${crypto.randomBytes(3).toString('hex')}.${kind.ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), buf, { flag: 'wx' });
  return { name, url: `/uploads/${name}`, size: buf.length };
}

export async function deleteUpload(name) {
  if (!SAFE_NAME.test(name)) throw new Error('Invalid file name.');
  await fs.unlink(path.join(UPLOAD_DIR, name));
}
