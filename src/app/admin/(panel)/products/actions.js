'use server';

// Product catalog changes. Admin and Super Admin only; every change keeps a
// revision and refreshes the public website.
import { revalidatePath } from 'next/cache';
import { prisma } from '../../../../lib/db';
import { getCurrentUser, hasRole } from '../../../../lib/auth';
import { refreshSite } from '../../../../lib/revalidate';
import { CATEGORY_OPTIONS, PRODUCT_FIELDS } from '../../../../components/sections/schemas';

class ActionError extends Error {}
const CATEGORIES = new Set(CATEGORY_OPTIONS.map((c) => c.value));
const TEXT_KEYS = PRODUCT_FIELDS.filter((f) => f.type !== 'boolean' && f.key !== 'category').map((f) => f.key);

async function guard() {
  const user = await getCurrentUser();
  if (!user) throw new ActionError('Your session has expired. Please log in again.');
  if (!hasRole(user.role, 'admin')) throw new ActionError('Only Admins can change products.');
  return user;
}

function action(fn) {
  return async (...args) => {
    try {
      return { ok: true, ...(await fn(...args)) };
    } catch (e) {
      if (e instanceof ActionError) return { ok: false, error: e.message };
      console.error('[admin/products]', e);
      return { ok: false, error: 'Something went wrong. Please try again.' };
    }
  };
}

const list = () => prisma.product.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'asc' }] });
const strip = ({ createdAt, updatedAt, ...p }) => p;

function done() {
  refreshSite();
  revalidatePath('/admin/products');
}

const toSlug = (s) => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60) || 'product';

function clean(input) {
  const data = {};
  for (const key of TEXT_KEYS) data[key] = String(input?.[key] ?? '').trim().slice(0, key === 'benefits' ? 1000 : 200);
  if (!data.name) throw new ActionError('Please enter a product name.');
  if (!CATEGORIES.has(input?.category)) throw new ActionError('Please choose a category.');
  if (/^\s*(javascript|data|vbscript):/i.test(data.image)) throw new ActionError('That photo address is not allowed.');
  data.category = input.category;
  data.featured = Boolean(input?.featured);
  data.visible = Boolean(input?.visible);
  return data;
}

async function uniqueSlug(name, exceptId) {
  const base = toSlug(name);
  for (let i = 0; ; i += 1) {
    const slug = i ? `${base}-${i + 1}` : base;
    const hit = await prisma.product.findUnique({ where: { slug }, select: { id: true } });
    if (!hit || hit.id === exceptId) return slug;
  }
}

export const createProduct = action(async (input) => {
  const user = await guard();
  const data = clean(input);
  const last = await prisma.product.findFirst({ orderBy: { order: 'desc' }, select: { order: true } });
  const product = await prisma.product.create({ data: { ...data, slug: await uniqueSlug(data.name), order: (last?.order ?? 0) + 1 } });
  await prisma.revision.create({ data: { entity: 'product', entityId: product.id, data: { created: true }, userId: user.id } });
  done();
  return { products: (await list()).map(strip), id: product.id };
});

export const updateProduct = action(async (id, input) => {
  const user = await guard();
  const before = await prisma.product.findUnique({ where: { id } });
  if (!before) throw new ActionError('This product no longer exists. Reload the page.');
  const data = clean(input);
  await prisma.revision.create({ data: { entity: 'product', entityId: id, data: strip(before), userId: user.id } });
  // Keep the web address stable once it exists; only fill it if missing.
  await prisma.product.update({ where: { id }, data });
  done();
  return { products: (await list()).map(strip) };
});

export const setProductFlag = action(async (id, flag, value) => {
  await guard();
  if (!['visible', 'featured'].includes(flag)) throw new ActionError('Unknown setting.');
  await prisma.product.update({ where: { id }, data: { [flag]: Boolean(value) } });
  done();
  return { products: (await list()).map(strip) };
});

export const reorderProducts = action(async (ids) => {
  await guard();
  const existing = await list();
  const known = new Set(existing.map((p) => p.id));
  if (!Array.isArray(ids) || ids.length !== existing.length || !ids.every((id) => known.has(id))) {
    throw new ActionError('The product list changed in the meantime. Reload the page and try again.');
  }
  await prisma.$transaction(ids.map((id, i) => prisma.product.update({ where: { id }, data: { order: i } })));
  done();
  return { products: (await list()).map(strip) };
});

export const deleteProduct = action(async (id) => {
  const user = await guard();
  const before = await prisma.product.findUnique({ where: { id } });
  if (!before) return { products: (await list()).map(strip) };
  await prisma.revision.create({ data: { entity: 'product', entityId: id, data: { deleted: true, ...strip(before) }, userId: user.id } });
  await prisma.product.delete({ where: { id } });
  done();
  return { products: (await list()).map(strip) };
});
