'use server';

// Every change to pages and sections goes through these actions. Each one
// checks the user's role on the server, keeps a revision of what it replaces,
// and refreshes the public website.
import { revalidatePath } from 'next/cache';
import { prisma } from '../../../../lib/db';
import { getCurrentUser, hasRole } from '../../../../lib/auth';
import { refreshSite } from '../../../../lib/revalidate';
import { SECTION_SCHEMAS, defaultDataFor } from '../../../../components/sections/schemas';

// Who may do what.
//   editor:      edit text/images, reorder, add, duplicate, show/hide sections
//   admin:       + delete sections, create pages, change page settings, delete pages
//   super_admin: everything
const MAX_DATA_BYTES = 200_000;
const RESERVED = new Set(['admin', 'api', 'uploads', '_next', 'favicon.ico', 'robots.txt', 'sitemap.xml']);

class ActionError extends Error {}

async function guard(minRole) {
  const user = await getCurrentUser();
  if (!user) throw new ActionError('Your session has expired. Please log in again.');
  if (!hasRole(user.role, minRole)) throw new ActionError('You do not have permission to do this.');
  return user;
}

/** Wrap an action so errors come back as { ok: false, error } instead of crashing the page. */
function action(fn) {
  return async (...args) => {
    try {
      return { ok: true, ...(await fn(...args)) };
    } catch (e) {
      if (e instanceof ActionError) return { ok: false, error: e.message };
      console.error('[admin/pages]', e);
      return { ok: false, error: 'Something went wrong. Please try again.' };
    }
  };
}

function done(pageId) {
  refreshSite();
  revalidatePath('/admin/pages');
  if (pageId) revalidatePath(`/admin/pages/${pageId}`);
}

const sectionsOf = (pageId) => prisma.section.findMany({ where: { pageId }, orderBy: { order: 'asc' } });

async function snapshot(entity, entityId, data, userId) {
  await prisma.revision.create({ data: { entity, entityId, data, userId } });
}

function normalizeSlug(input) {
  return String(input ?? '')
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^a-z0-9/-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/\/{2,}/g, '/')
    .replace(/(^-|-$)/g, '');
}

function checkSlug(slug) {
  if (slug.length > 80) throw new ActionError('The web address is too long (max 80 characters).');
  if (RESERVED.has(slug.split('/')[0])) throw new ActionError(`"/${slug}" is reserved. Please choose another address.`);
}

function checkData(type, data) {
  if (!SECTION_SCHEMAS[type]) throw new ActionError('Unknown section type.');
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new ActionError('Invalid section content.');
  if (JSON.stringify(data).length > MAX_DATA_BYTES) throw new ActionError('This section is too large to save.');
  const bad = findUnsafeLink(data);
  if (bad) {
    throw new ActionError(`This link is not allowed: "${bad.slice(0, 60)}". Use a page address like /contact, or a https://, tel: or mailto: link.`);
  }
}

// Block script links (javascript:, data: ...) anywhere in section content.
function findUnsafeLink(value) {
  if (typeof value === 'string') return /^\s*(javascript|data|vbscript):/i.test(value) ? value : null;
  if (value && typeof value === 'object') {
    for (const v of Object.values(value)) {
      const bad = findUnsafeLink(v);
      if (bad) return bad;
    }
  }
  return null;
}

const cleanText = (v, max = 300) => String(v ?? '').trim().slice(0, max);

// ---------------------------------------------------------------- pages

export const createPage = action(async ({ title, slug, addToMenu }) => {
  const user = await guard('admin');
  title = cleanText(title, 120);
  slug = normalizeSlug(slug || title);
  if (!title) throw new ActionError('Please enter a page title.');
  if (!slug) throw new ActionError('Please enter a web address for the page.');
  checkSlug(slug);
  if (await prisma.page.findUnique({ where: { slug } })) throw new ActionError(`A page already exists at "/${slug}".`);

  const last = await prisma.page.findFirst({ orderBy: { order: 'desc' }, select: { order: true } });
  const header = defaultDataFor('pageHeader');
  header.title = title;
  header.badge = '';
  const page = await prisma.page.create({
    data: {
      slug, title, seoTitle: title, published: false, order: (last?.order ?? 0) + 1,
      sections: { create: [{ type: 'pageHeader', label: 'Page title header', order: 0, data: header }] },
    },
  });

  if (addToMenu) {
    const row = await prisma.setting.findUnique({ where: { key: 'navigation' } });
    const nav = row?.value ?? { items: [] };
    nav.items = [...(nav.items || []), { label: title, href: `/${slug}` }];
    await prisma.setting.upsert({ where: { key: 'navigation' }, update: { value: nav }, create: { key: 'navigation', value: nav } });
  }

  await snapshot('page', page.id, { created: true, title, slug }, user.id);
  done(page.id);
  return { id: page.id };
});

export const updatePage = action(async (pageId, input) => {
  const user = await guard('admin');
  const page = await prisma.page.findUnique({ where: { id: pageId } });
  if (!page) throw new ActionError('This page no longer exists.');

  const data = {
    title: cleanText(input.title, 120) || page.title,
    seoTitle: cleanText(input.seoTitle, 120) || null,
    seoDescription: cleanText(input.seoDescription, 320) || null,
    published: page.slug === '' ? true : Boolean(input.published), // the home page is always live
  };
  if (page.slug !== '' && input.slug !== undefined) {
    const slug = normalizeSlug(input.slug);
    if (!slug) throw new ActionError('Please enter a web address for the page.');
    checkSlug(slug);
    if (slug !== page.slug && (await prisma.page.findUnique({ where: { slug } }))) {
      throw new ActionError(`A page already exists at "/${slug}".`);
    }
    data.slug = slug;
  }

  await snapshot('page', page.id, { title: page.title, slug: page.slug, seoTitle: page.seoTitle, seoDescription: page.seoDescription, published: page.published }, user.id);
  const updated = await prisma.page.update({ where: { id: pageId }, data });
  done(pageId);
  return { page: updated };
});

export const deletePage = action(async (pageId) => {
  const user = await guard('admin');
  const page = await prisma.page.findUnique({ where: { id: pageId }, include: { sections: true } });
  if (!page) return {};
  if (page.slug === '') throw new ActionError('The home page cannot be deleted.');
  await snapshot('page', page.id, { deleted: true, ...page }, user.id);
  await prisma.page.delete({ where: { id: pageId } });
  done();
  return {};
});

// ---------------------------------------------------------------- sections

export const addSection = action(async (pageId, type, position) => {
  await guard('editor');
  if (!SECTION_SCHEMAS[type]) throw new ActionError('Unknown section type.');
  if (!(await prisma.page.findUnique({ where: { id: pageId }, select: { id: true } }))) throw new ActionError('This page no longer exists.');
  const existing = await sectionsOf(pageId);

  const at = Math.max(0, Math.min(Number.isInteger(position) ? position : existing.length, existing.length));
  const created = await prisma.$transaction(async (tx) => {
    const section = await tx.section.create({
      data: { pageId, type, label: SECTION_SCHEMAS[type].label, order: at, data: defaultDataFor(type) },
    });
    const ordered = [...existing];
    ordered.splice(at, 0, section);
    await Promise.all(ordered.map((s, i) => tx.section.update({ where: { id: s.id }, data: { order: i } })));
    return section;
  });
  done(pageId);
  return { sections: await sectionsOf(pageId), id: created.id };
});

export const updateSection = action(async (sectionId, { label, data }) => {
  const user = await guard('editor');
  const section = await prisma.section.findUnique({ where: { id: sectionId } });
  if (!section) throw new ActionError('This section no longer exists. Reload the page.');
  checkData(section.type, data);

  await snapshot('section', section.id, { label: section.label, data: section.data }, user.id);
  const updated = await prisma.section.update({
    where: { id: sectionId },
    data: { data, label: cleanText(label, 80) || section.label },
  });
  done(section.pageId);
  return { section: updated };
});

export const reorderSections = action(async (pageId, ids) => {
  await guard('editor');
  const existing = await sectionsOf(pageId);
  const known = new Set(existing.map((s) => s.id));
  if (!Array.isArray(ids) || ids.length !== existing.length || !ids.every((id) => known.has(id))) {
    throw new ActionError('The section list changed in the meantime. Reload the page and try again.');
  }
  await prisma.$transaction(ids.map((id, i) => prisma.section.update({ where: { id }, data: { order: i } })));
  done(pageId);
  return { sections: await sectionsOf(pageId) };
});

export const setSectionVisible = action(async (sectionId, visible) => {
  await guard('editor');
  const section = await prisma.section.update({ where: { id: sectionId }, data: { visible: Boolean(visible) } });
  done(section.pageId);
  return { sections: await sectionsOf(section.pageId) };
});

export const duplicateSection = action(async (sectionId) => {
  await guard('editor');
  const source = await prisma.section.findUnique({ where: { id: sectionId } });
  if (!source) throw new ActionError('This section no longer exists.');
  const existing = await sectionsOf(source.pageId);
  const at = existing.findIndex((s) => s.id === sectionId) + 1;

  const copy = await prisma.$transaction(async (tx) => {
    const created = await tx.section.create({
      data: { pageId: source.pageId, type: source.type, label: `${source.label || SECTION_SCHEMAS[source.type]?.label} (copy)`, order: at, visible: source.visible, data: source.data },
    });
    const ordered = [...existing];
    ordered.splice(at, 0, created);
    await Promise.all(ordered.map((s, i) => tx.section.update({ where: { id: s.id }, data: { order: i } })));
    return created;
  });
  done(source.pageId);
  return { sections: await sectionsOf(source.pageId), id: copy.id };
});

export const deleteSection = action(async (sectionId) => {
  const user = await guard('admin');
  const section = await prisma.section.findUnique({ where: { id: sectionId } });
  if (!section) return {};
  await snapshot('section', section.id, { deleted: true, ...section }, user.id);
  await prisma.section.delete({ where: { id: sectionId } });
  const rest = await sectionsOf(section.pageId);
  await prisma.$transaction(rest.map((s, i) => prisma.section.update({ where: { id: s.id }, data: { order: i } })));
  done(section.pageId);
  return { sections: await sectionsOf(section.pageId) };
});
