import { NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySession } from './lib/session';

// First line of defence for /admin: no valid session cookie -> login page.
// (Every admin page and action also checks the user in the database.)
export async function middleware(request) {
  const { pathname, search } = request.nextUrl;
  if (pathname === '/admin/login') return NextResponse.next();

  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    const next = pathname + search;
    const to = next === '/admin' ? '/admin/login' : `/admin/login?next=${encodeURIComponent(next)}`;
    // Use the domain the visitor came on: behind the Cloudflare tunnel,
    // request.nextUrl only knows the local address the server listens on.
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || request.nextUrl.host;
    const proto = (request.headers.get('x-forwarded-proto') || request.nextUrl.protocol.replace(':', '')).split(',')[0];
    return NextResponse.redirect(new URL(to, `${proto}://${host}`));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
