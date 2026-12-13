'use server';

import bcrypt from 'bcryptjs';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '../../lib/db';
import { SESSION_COOKIE, sessionCookieOptions, signSession } from '../../lib/session';
import { requireUser } from '../../lib/auth';
import { refreshSite } from '../../lib/revalidate';

// Simple in-memory brute-force guard: 5 failed tries per email+IP in 15 minutes.
const MAX_FAILS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const failures = globalThis.__loginFailures ?? (globalThis.__loginFailures = new Map());

function safeNext(next) {
  // Only allow redirects back into the admin panel (no open redirects).
  return typeof next === 'string' && next.startsWith('/admin') && !next.startsWith('//') ? next : '/admin';
}

export async function loginAction(_prevState, formData) {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');
  const next = safeNext(formData.get('next'));

  if (!email || !password) return { error: 'Please enter your email and password.', email };

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const key = `${email}|${ip}`;
  const now = Date.now();
  const record = failures.get(key);
  if (record && now - record.first < WINDOW_MS && record.count >= MAX_FAILS) {
    const minutes = Math.ceil((WINDOW_MS - (now - record.first)) / 60000);
    return { error: `Too many failed attempts. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`, email };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  // Compare against a dummy hash when the user doesn't exist, so timing doesn't reveal which emails exist.
  const hash = user?.passwordHash ?? (globalThis.__dummyHash ??= bcrypt.hashSync('no-such-user-placeholder', 12));
  const ok = await bcrypt.compare(password, hash);

  if (!user || !ok || !user.active) {
    const fresh = !record || now - record.first >= WINDOW_MS;
    failures.set(key, { first: fresh ? now : record.first, count: fresh ? 1 : record.count + 1 });
    return { error: 'Incorrect email or password.', email };
  }

  failures.delete(key);
  await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });

  const token = await signSession({ userId: user.id, role: user.role });
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions);
  redirect(next);
}

export async function logoutAction() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect('/admin/login');
}

export async function refreshSiteAction() {
  await requireUser('editor');
  refreshSite();
  redirect('/admin?refreshed=1');
}
