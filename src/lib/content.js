// Read the public site content from the database.
//
// Results are cached and tagged with CONTENT_TAG; the admin panel calls
// revalidateTag(CONTENT_TAG) after every save so the site updates instantly
// without hitting the database on every visit. If the database is unreachable
// the site falls back to the defaults in src/content/ instead of crashing.
import { unstable_cache } from 'next/cache';
import { prisma } from './db';
import { DEFAULT_SETTINGS, DEFAULT_PAGES } from '../content/defaults';
import { DEFAULT_PRODUCTS } from '../content/products';

export const CONTENT_TAG = 'site-content';

function mergeSettings(rows) {
  const settings = structuredClone(DEFAULT_SETTINGS);
  for (const { key, value } of rows) {
    settings[key] = value && typeof value === 'object' && !Array.isArray(value)
      ? { ...(settings[key] || {}), ...value }
      : value;
  }
  return settings;
}

export const getSettings = unstable_cache(
  async () => {
    try {
      return mergeSettings(await prisma.setting.findMany());
    } catch (e) {
      console.error('[content] settings fallback:', e.message);
      return structuredClone(DEFAULT_SETTINGS);
    }
  },
  ['settings'],
  { tags: [CONTENT_TAG] },
);

function defaultPage(slug) {
  const page = DEFAULT_PAGES.find((p) => p.slug === slug);
  if (!page) return null;
  return {
    ...page,
    id: `default-${slug || 'home'}`,
    published: true,
    sections: page.sections.map((s, i) => ({ id: `default-${slug}-${i}`, label: null, visible: true, order: i, ...s })),
  };
}

/** A published page with its visible sections in order, or null. */
export const getPage = unstable_cache(
  async (slug) => {
    try {
      const page = await prisma.page.findUnique({
        where: { slug },
        include: { sections: { where: { visible: true }, orderBy: { order: 'asc' } } },
      });
      if (!page || !page.published) return null;
      return page;
    } catch (e) {
      console.error('[content] page fallback:', e.message);
      return defaultPage(slug);
    }
  },
  ['page'],
  { tags: [CONTENT_TAG] },
);

/** Slugs of every published page (used for static generation). */
export const getPageSlugs = unstable_cache(
  async () => {
    try {
      const pages = await prisma.page.findMany({ where: { published: true }, select: { slug: true } });
      return pages.map((p) => p.slug);
    } catch {
      return DEFAULT_PAGES.map((p) => p.slug);
    }
  },
  ['page-slugs'],
  { tags: [CONTENT_TAG] },
);

/** Visible products in admin order. */
export const getProducts = unstable_cache(
  async () => {
    try {
      const rows = await prisma.product.findMany({ where: { visible: true }, orderBy: [{ order: 'asc' }, { createdAt: 'asc' }] });
      return rows.map(({ createdAt, updatedAt, ...p }) => ({ ...p, id: p.slug }));
    } catch (e) {
      console.error('[content] products fallback:', e.message);
      return DEFAULT_PRODUCTS;
    }
  },
  ['products'],
  { tags: [CONTENT_TAG] },
);
