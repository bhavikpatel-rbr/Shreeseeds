'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '../../../../lib/db';
import { getCurrentUser, hasRole } from '../../../../lib/auth';
import { refreshSite } from '../../../../lib/revalidate';
import { SETTINGS_SCHEMAS } from '../../../../components/sections/schemas';

const unsafe = (v) => (typeof v === 'string'
  ? /^\s*(javascript|data|vbscript):/i.test(v)
  : v && typeof v === 'object' && Object.values(v).some(unsafe));

/** Save one settings group (brand, contact, ...). Super Admin only. */
export async function saveSetting(key, value) {
  try {
    const user = await getCurrentUser();
    if (!user) return { ok: false, error: 'Your session has expired. Please log in again.' };
    if (!hasRole(user.role, 'super_admin')) return { ok: false, error: 'Only the Super Admin can change site settings.' };
    const schema = SETTINGS_SCHEMAS[key];
    if (!schema) return { ok: false, error: 'Unknown settings group.' };
    if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false, error: 'Invalid settings.' };
    if (unsafe(value)) return { ok: false, error: 'Script links (javascript:, data:) are not allowed.' };

    // Keep only the known fields.
    const clean = Object.fromEntries(schema.fields.map((f) => [f.key, value[f.key]]));
    if (key === 'contact' && clean.whatsapp) clean.whatsapp = String(clean.whatsapp).replace(/\D/g, '');
    if (key === 'navigation') clean.items = (clean.items || []).filter((i) => i?.label && i?.href);
    if (key === 'seo' && clean.titleTemplate && !clean.titleTemplate.includes('%s')) {
      return { ok: false, error: 'The title pattern must contain %s (the page title).' };
    }

    const before = await prisma.setting.findUnique({ where: { key } });
    if (before) await prisma.revision.create({ data: { entity: 'setting', entityId: key, data: before.value, userId: user.id } });
    await prisma.setting.upsert({ where: { key }, update: { value: clean }, create: { key, value: clean } });
    refreshSite();
    revalidatePath('/admin/settings');
    return { ok: true, value: clean };
  } catch (e) {
    console.error('[admin/settings]', e);
    return { ok: false, error: 'Something went wrong. Please try again.' };
  }
}
