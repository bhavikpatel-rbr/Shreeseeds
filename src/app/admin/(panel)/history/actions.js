'use server';

// Restore an older version from the history (Revision table). Before anything
// is overwritten, the current state is saved as a new revision, so a restore
// can itself be undone.
import { revalidatePath } from 'next/cache';
import { prisma } from '../../../../lib/db';
import { getCurrentUser, hasRole } from '../../../../lib/auth';
import { refreshSite } from '../../../../lib/revalidate';

class RestoreError extends Error {}
const noDates = ({ createdAt, updatedAt, ...rest }) => rest;
const plain = (row) => JSON.parse(JSON.stringify(row));

async function save(entity, entityId, data, userId) {
  await prisma.revision.create({ data: { entity, entityId, data: plain(data), userId } });
}

async function restoreSection(rev, user) {
  const old = rev.data;
  const current = await prisma.section.findUnique({ where: { id: rev.entityId } });

  if (old.deleted) {
    if (current) throw new RestoreError('This section already exists again.');
    const page = await prisma.page.findUnique({ where: { id: old.pageId }, include: { sections: { orderBy: { order: 'asc' } } } });
    if (!page) throw new RestoreError('The page this section belonged to was deleted. Restore the page first.');
    const at = Math.min(old.order ?? page.sections.length, page.sections.length);
    await prisma.$transaction(async (tx) => {
      await tx.section.create({ data: { id: old.id, pageId: old.pageId, type: old.type, label: old.label, visible: old.visible ?? true, order: at, data: old.data } });
      const ordered = [...page.sections];
      ordered.splice(at, 0, { id: old.id });
      await Promise.all(ordered.map((s, i) => tx.section.update({ where: { id: s.id }, data: { order: i } })));
    });
    return `Section “${old.label || old.type}” is back on ${page.title}.`;
  }

  if (!current) throw new RestoreError('This section was deleted. Restore its “deleted” entry instead.');
  await save('section', current.id, { label: current.label, data: current.data, restoredFrom: rev.id }, user.id);
  await prisma.section.update({ where: { id: current.id }, data: { data: old.data, label: old.label ?? current.label } });
  return `Section “${current.label || current.type}” restored to the version from ${rev.createdAt.toLocaleString('en-IN')}.`;
}

async function restorePage(rev, user) {
  const old = rev.data;
  const current = await prisma.page.findUnique({ where: { id: rev.entityId } });

  if (old.deleted) {
    if (current) throw new RestoreError('This page already exists again.');
    if (await prisma.page.findUnique({ where: { slug: old.slug } })) throw new RestoreError(`Another page now uses “/${old.slug}”. Change its address first.`);
    await prisma.page.create({
      data: {
        id: old.id, slug: old.slug, title: old.title, seoTitle: old.seoTitle, seoDescription: old.seoDescription,
        published: false, order: old.order ?? 0,
        sections: { create: (old.sections || []).map((s) => ({ id: s.id, type: s.type, label: s.label, order: s.order, visible: s.visible, data: s.data })) },
      },
    });
    return `Page “${old.title}” is back (as a draft — switch it to Live in Page settings).`;
  }
  if (old.created) throw new RestoreError('This entry only records that the page was created.');
  if (!current) throw new RestoreError('This page was deleted. Restore its “deleted” entry instead.');
  if (old.slug !== current.slug && (await prisma.page.findUnique({ where: { slug: old.slug } }))) {
    throw new RestoreError(`Another page now uses “/${old.slug}”.`);
  }
  await save('page', current.id, { title: current.title, slug: current.slug, seoTitle: current.seoTitle, seoDescription: current.seoDescription, published: current.published, restoredFrom: rev.id }, user.id);
  await prisma.page.update({
    where: { id: current.id },
    data: { title: old.title, slug: current.slug === '' ? '' : old.slug, seoTitle: old.seoTitle, seoDescription: old.seoDescription, published: current.slug === '' ? true : old.published },
  });
  return `Page settings for “${old.title}” restored.`;
}

const PRODUCT_KEYS = ['name', 'category', 'categoryLabel', 'image', 'yield', 'duration', 'spacing', 'benefits', 'seedRate', 'packaging', 'cropsRepresented', 'featured', 'visible'];
const productData = (o) => Object.fromEntries(PRODUCT_KEYS.map((k) => [k, o[k]]));

async function restoreProduct(rev, user) {
  const old = rev.data;
  const current = await prisma.product.findUnique({ where: { id: rev.entityId } });
  if (old.created) throw new RestoreError('This entry only records that the product was added.');
  if (old.deleted) {
    if (current) throw new RestoreError('This product already exists again.');
    const slugTaken = await prisma.product.findUnique({ where: { slug: old.slug } });
    await prisma.product.create({ data: { id: old.id, slug: slugTaken ? `${old.slug}-restored` : old.slug, order: old.order ?? 0, ...productData(old) } });
    return `Product “${old.name}” is back.`;
  }
  if (!current) throw new RestoreError('This product was deleted. Restore its “deleted” entry instead.');
  await save('product', current.id, { ...noDates(current), restoredFrom: rev.id }, user.id);
  await prisma.product.update({ where: { id: current.id }, data: productData(old) });
  return `Product “${old.name}” restored.`;
}

async function restoreSetting(rev, user) {
  const current = await prisma.setting.findUnique({ where: { key: rev.entityId } });
  if (current) await save('setting', rev.entityId, current.value, user.id);
  await prisma.setting.upsert({ where: { key: rev.entityId }, update: { value: rev.data }, create: { key: rev.entityId, value: rev.data } });
  return `Site settings “${rev.entityId}” restored.`;
}

async function restoreInquiry(rev) {
  const old = rev.data;
  if (!old.deleted) throw new RestoreError('Nothing to restore.');
  if (await prisma.inquiry.findUnique({ where: { id: old.id } })) throw new RestoreError('This inquiry already exists again.');
  const { deleted, createdAt, updatedAt, ...fields } = old;
  await prisma.inquiry.create({ data: { ...fields, createdAt: new Date(createdAt) } });
  return `Inquiry from ${old.name} is back in the inbox.`;
}

const RESTORERS = { section: restoreSection, page: restorePage, product: restoreProduct, setting: restoreSetting, inquiry: restoreInquiry };

export async function restoreRevision(id) {
  try {
    const user = await getCurrentUser();
    if (!user) return { ok: false, error: 'Your session has expired. Please log in again.' };
    if (!hasRole(user.role, 'admin')) return { ok: false, error: 'Only Admins can restore old versions.' };
    const rev = await prisma.revision.findUnique({ where: { id } });
    if (!rev) return { ok: false, error: 'This history entry no longer exists.' };
    if (rev.entity === 'setting' && !hasRole(user.role, 'super_admin')) return { ok: false, error: 'Only the Super Admin can restore site settings.' };
    const restore = RESTORERS[rev.entity];
    if (!restore) return { ok: false, error: 'This kind of change cannot be restored.' };

    const message = await restore(rev, user);
    refreshSite();
    revalidatePath('/admin', 'layout');
    return { ok: true, message };
  } catch (e) {
    if (e instanceof RestoreError) return { ok: false, error: e.message };
    console.error('[admin/history]', e);
    return { ok: false, error: 'Could not restore. Please try again.' };
  }
}
