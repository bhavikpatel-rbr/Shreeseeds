// Signed session token (JWT, HS256) kept in an httpOnly cookie.
// Edge-safe: used by both middleware and server code, so no database imports here.
import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'ss_admin_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

let cachedKey;
async function secretKey() {
  if (cachedKey) return cachedKey;
  let secret = process.env.SESSION_SECRET;
  const dbUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.PRISMA_DATABASE_URL;
  if (!secret && dbUrl && /^postgres(ql)?:\/\//.test(dbUrl)) {
    // On hosted Postgres (Vercel) no extra secret has to be typed in: derive a stable
    // one from the (private) database connection string. Changing that password logs everyone out.
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`shreeseeds-session:${dbUrl}`));
    secret = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  if (!secret || secret.length < 32) {
    throw new Error('SESSION_SECRET must be set (at least 32 characters) in .env.local');
  }
  cachedKey = new TextEncoder().encode(secret);
  return cachedKey;
}

export async function signSession({ userId, role }) {
  return new SignJWT({ role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(await secretKey());
}

/** Returns { userId, role } or null when the token is missing, expired or forged. */
export async function verifySession(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, await secretKey(), { algorithms: ['HS256'] });
    return { userId: payload.sub, role: payload.role };
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: SESSION_MAX_AGE,
};
