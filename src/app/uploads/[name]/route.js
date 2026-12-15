import { SAFE_NAME, TYPE_BY_EXT, readUpload } from '../../../lib/media';

// Serves uploaded photos. File names are random and never change, so they can be cached for a long time.
export async function GET(_req, { params }) {
  const { name } = await params;
  if (!SAFE_NAME.test(name)) return new Response('Not found', { status: 404 });
  const body = await readUpload(name);
  if (!body) return new Response('Not found', { status: 404 });
  return new Response(body, {
    headers: {
      'Content-Type': TYPE_BY_EXT[name.split('.').pop()],
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
