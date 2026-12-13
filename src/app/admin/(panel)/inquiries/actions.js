'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '../../../../lib/db';
import { getCurrentUser, hasRole } from '../../../../lib/auth';

const STATUSES = ['new', 'contacted', 'closed'];

export async function updateInquiry(id, { status, note }) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Your session has expired. Please log in again.' };
  if (status !== undefined && !STATUSES.includes(status)) return { ok: false, error: 'Unknown status.' };
  const data = {};
  if (status !== undefined) data.status = status;
  if (note !== undefined) data.note = String(note).slice(0, 2000) || null;
  try {
    const inquiry = await prisma.inquiry.update({ where: { id }, data });
    revalidatePath('/admin/inquiries');
    revalidatePath('/admin');
    return { ok: true, inquiry: { ...inquiry, createdAt: inquiry.createdAt.toISOString(), updatedAt: inquiry.updatedAt.toISOString() } };
  } catch {
    return { ok: false, error: 'This inquiry no longer exists.' };
  }
}

export async function deleteInquiry(id) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Your session has expired. Please log in again.' };
  if (!hasRole(user.role, 'admin')) return { ok: false, error: 'Only Admins can delete inquiries.' };
  const before = await prisma.inquiry.findUnique({ where: { id } });
  if (before) {
    await prisma.revision.create({ data: { entity: 'inquiry', entityId: id, data: { deleted: true, ...before, createdAt: before.createdAt.toISOString(), updatedAt: before.updatedAt.toISOString() }, userId: user.id } });
    await prisma.inquiry.delete({ where: { id } });
  }
  revalidatePath('/admin/inquiries');
  revalidatePath('/admin');
  return { ok: true };
}
