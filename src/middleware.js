import { NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySession } from './lib/session';

// First line of defence for /admin: no valid session cookie -> login page.
// (Every admin page and action also checks the user in the database.)
export async function middleware(request) {
  const { pathname, search } = request.nextUrl;
  if (pathname === '/admin/login') return NextResponse.next();

  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    const url = request.nextUrl.clone();
    url.pathname = '/admin/login';
    url.search = '';
    const next = pathname + search;
    if (next !== '/admin') url.searchParams.set('next', next);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
