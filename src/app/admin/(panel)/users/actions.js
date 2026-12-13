'use server';

import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';
import { prisma } from '../../../../lib/db';
import { getCurrentUser, hasRole, ROLES } from '../../../../lib/auth';

class UserError extends Error {}
const PUBLIC = { id: true, name: true, email: true, role: true, active: true, lastLoginAt: true, createdAt: true };

function checkPassword(pw) {
  pw = String(pw ?? '');
  if (pw.length < 8) throw new UserError('The password needs at least 8 characters.');
  if (pw.length > 72) throw new UserError('The password can have at most 72 characters.');
  return pw;
}

async function superAdmin() {
  const user = await getCurrentUser();
  if (!user) throw new UserError('Your session has expired. Please log in again.');
  if (!hasRole(user.role, 'super_admin')) throw new UserError('Only the Super Admin can manage users.');
  return user;
}

/** At least one active Super Admin must always remain. */
async function keepOneSuperAdmin(exceptId) {
  const others = await prisma.user.count({ where: { role: 'super_admin', active: true, id: { not: exceptId } } });
  if (!others) throw new UserError('There must always be at least one active Super Admin.');
}

const serial = (u) => ({ ...u, lastLoginAt: u.lastLoginAt?.toISOString() ?? null, createdAt: u.createdAt.toISOString() });
const list = async () => (await prisma.user.findMany({ select: PUBLIC, orderBy: { createdAt: 'asc' } })).map(serial);

function wrap(fn) {
  return async (...args) => {
    try {
      const out = await fn(...args);
      revalidatePath('/admin/users');
      return { ok: true, users: await list(), ...out };
    } catch (e) {
      if (e instanceof UserError) return { ok: false, error: e.message };
      if (e?.code === 'P2002') return { ok: false, error: 'A user with this email already exists.' };
      console.error('[admin/users]', e);
      return { ok: false, error: 'Something went wrong. Please try again.' };
    }
  };
}

export const createUser = wrap(async ({ name, email, role, password }) => {
  await superAdmin();
  name = String(name ?? '').trim().slice(0, 80);
  email = String(email ?? '').trim().toLowerCase();
  if (!name) throw new UserError('Please enter a name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new UserError('Please enter a valid email.');
  if (!ROLES[role]) throw new UserError('Please choose a role.');
  const passwordHash = await bcrypt.hash(checkPassword(password), 12);
  await prisma.user.create({ data: { name, email, role, passwordHash, active: true } });
  return { message: `${name} can now log in as ${ROLES[role].label}.` };
});

export const updateUser = wrap(async (id, { name, role, active }) => {
  const me = await superAdmin();
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) throw new UserError('This user no longer exists.');
  const data = {};
  if (name !== undefined) data.name = String(name).trim().slice(0, 80) || target.name;
  if (role !== undefined) {
    if (!ROLES[role]) throw new UserError('Unknown role.');
    if (id === me.id && role !== 'super_admin') throw new UserError('You cannot lower your own role.');
    if (target.role === 'super_admin' && role !== 'super_admin') await keepOneSuperAdmin(id);
    data.role = role;
  }
  if (active !== undefined) {
    if (id === me.id && !active) throw new UserError('You cannot deactivate yourself.');
    if (target.role === 'super_admin' && !active) await keepOneSuperAdmin(id);
    data.active = Boolean(active);
  }
  await prisma.user.update({ where: { id }, data });
  return { message: 'User updated.' };
});

export const resetUserPassword = wrap(async (id, password) => {
  await superAdmin();
  const passwordHash = await bcrypt.hash(checkPassword(password), 12);
  const u = await prisma.user.update({ where: { id }, data: { passwordHash } });
  return { message: `New password set for ${u.name}. Share it with them privately.` };
});

export const deleteUser = wrap(async (id) => {
  const me = await superAdmin();
  if (id === me.id) throw new UserError('You cannot delete yourself.');
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) return {};
  if (target.role === 'super_admin') await keepOneSuperAdmin(id);
  await prisma.user.delete({ where: { id } }); // their history entries stay, shown as "System"
  return { message: `${target.name} was removed.` };
});

// ---- My account (any logged-in user) ----

export async function updateMyAccount({ name, currentPassword, newPassword }) {
  try {
    const me = await getCurrentUser();
    if (!me) return { ok: false, error: 'Your session has expired. Please log in again.' };
    const full = await prisma.user.findUnique({ where: { id: me.id } });
    const data = {};
    if (name !== undefined && String(name).trim()) data.name = String(name).trim().slice(0, 80);
    if (newPassword) {
      if (!(await bcrypt.compare(String(currentPassword ?? ''), full.passwordHash))) {
        return { ok: false, error: 'Your current password is not correct.' };
      }
      data.passwordHash = await bcrypt.hash(checkPassword(newPassword), 12);
    }
    await prisma.user.update({ where: { id: me.id }, data });
    revalidatePath('/admin', 'layout');
    return { ok: true, message: newPassword ? 'Password changed. Use the new one next time you log in.' : 'Name saved.' };
  } catch (e) {
    if (e instanceof UserError) return { ok: false, error: e.message };
    console.error('[admin/account]', e);
    return { ok: false, error: 'Something went wrong. Please try again.' };
  }
}
