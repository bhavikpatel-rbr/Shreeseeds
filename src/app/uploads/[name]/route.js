import { promises as fs } from 'node:fs';
import path from 'node:path';
import { SAFE_NAME, TYPE_BY_EXT, UPLOAD_DIR } from '../../../lib/media';

// Serves uploaded photos. File names are random and never change, so they can be cached for a long time.
export async function GET(_req, { params }) {
  const { name } = await params;
  if (!SAFE_NAME.test(name)) return new Response('Not found', { status: 404 });
  try {
    const body = await fs.readFile(path.join(UPLOAD_DIR, name));
    return new Response(body, {
      headers: {
        'Content-Type': TYPE_BY_EXT[name.split('.').pop()],
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
