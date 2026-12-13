// Server-side auth helpers for the admin panel. Import only from server components,
// server actions and route handlers.
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from './db';
import { SESSION_COOKIE, verifySession } from './session';

export const ROLES = {
  super_admin: { label: 'Super Admin', rank: 3 },
  admin: { label: 'Admin', rank: 2 },
  editor: { label: 'Editor', rank: 1 },
};

/** True when `role` is at least `minRole` (super_admin > admin > editor). */
export function hasRole(role, minRole) {
  return (ROLES[role]?.rank ?? 0) >= (ROLES[minRole]?.rank ?? Infinity);
}

/**
 * The logged-in, still-active user, or null. Always re-reads the user from the
 * database, so a deactivated user or a changed role takes effect immediately.
 */
export async function getCurrentUser() {
  const store = await cookies();
  const session = await verifySession(store.get(SESSION_COOKIE)?.value);
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, name: true, role: true, active: true, lastLoginAt: true },
  });
  if (!user || !user.active) return null;
  return user;
}

/** Use at the top of admin pages/actions. Redirects to login, or to the dashboard if the role is too low. */
export async function requireUser(minRole = 'editor') {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');
  if (!hasRole(user.role, minRole)) redirect('/admin?denied=1');
  return user;
}
