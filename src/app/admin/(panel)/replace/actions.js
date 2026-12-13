'use server';

// Find & replace a word or phrase across the whole website: every section,
// page title/SEO text, product and site setting. Each changed item keeps a
// revision, so a replace can be undone from History.
import { revalidatePath } from 'next/cache';
import { prisma } from '../../../../lib/db';
import { getCurrentUser, hasRole } from '../../../../lib/auth';
import { refreshSite } from '../../../../lib/revalidate';
import { SECTION_SCHEMAS, SETTINGS_SCHEMAS } from '../../../../components/sections/schemas';

// Machine values that must never be rewritten (they would break filters and styles).
const SKIP_KEYS = new Set(['id', 'category', 'type', 'style', 'size', 'icon', 'imagePosition', 'descriptionStyle', 'slug']);
const PRODUCT_TEXT = ['name', 'categoryLabel', 'image', 'yield', 'duration', 'spacing', 'benefits', 'seedRate', 'packaging', 'cropsRepresented'];
const PAGE_TEXT = ['title', 'seoTitle', 'seoDescription'];
const MAX_HITS = 400;

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function pattern(term, { matchCase, wholeWord }) {
  const body = escape(term);
  return new RegExp(wholeWord ? `(?<![\\p{L}\\p{N}_])${body}(?![\\p{L}\\p{N}_])` : body, `gu${matchCase ? '' : 'i'}`);
}

/** Call fn(text, path) for every editable string; returns a copy with fn's results. */
function mapStrings(value, fn, path = []) {
  if (typeof value === 'string') return fn(value, path);
  if (Array.isArray(value)) return value.map((v, i) => mapStrings(v, fn, [...path, i]));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, SKIP_KEYS.has(k) ? v : mapStrings(v, fn, [...path, k])]));
  }
  return value;
}

async function loadTargets() {
  const [sections, pages, products, settings] = await Promise.all([
    prisma.section.findMany({ include: { page: { select: { id: true, title: true } } }, orderBy: [{ pageId: 'asc' }, { order: 'asc' }] }),
    prisma.page.findMany({ orderBy: { order: 'asc' } }),
    prisma.product.findMany({ orderBy: { order: 'asc' } }),
    prisma.setting.findMany(),
  ]);
  return [
    ...pages.map((p) => ({ key: `page:${p.id}`, entity: 'page', id: p.id, title: `Page settings · ${p.title}`, link: `/admin/pages/${p.id}`, value: Object.fromEntries(PAGE_TEXT.map((k) => [k, p[k] ?? ''])), row: p })),
    ...sections.map((s) => ({ key: `section:${s.id}`, entity: 'section', id: s.id, title: `${s.page.title} · ${s.label || SECTION_SCHEMAS[s.type]?.label || s.type}`, link: `/admin/pages/${s.page.id}`, value: s.data, row: s })),
    ...products.map((p) => ({ key: `product:${p.id}`, entity: 'product', id: p.id, title: `Product · ${p.name}`, link: '/admin/products', value: Object.fromEntries(PRODUCT_TEXT.map((k) => [k, p[k] ?? ''])), row: p })),
    ...settings.map((s) => ({ key: `setting:${s.key}`, entity: 'setting', id: s.key, title: `Site settings · ${SETTINGS_SCHEMAS[s.key]?.label || s.key}`, link: '/admin/settings', value: s.value, row: s })),
  ];
}

async function guard(entityCheck) {
  const user = await getCurrentUser();
  if (!user) return [null, 'Your session has expired. Please log in again.'];
  if (!hasRole(user.role, 'admin')) return [null, 'Only Admins can use find & replace.'];
  return [user, entityCheck?.(user) || null];
}

export async function findText(term, opts = {}) {
  const [user, err] = await guard();
  if (err) return { ok: false, error: err };
  term = String(term || '');
  if (term.trim().length < 2) return { ok: false, error: 'Type at least 2 characters.' };
  const re = pattern(term, opts);
  const groups = [];
  let total = 0;

  for (const t of await loadTargets()) {
    if (t.entity === 'setting' && !hasRole(user.role, 'super_admin')) continue;
    const hits = [];
    mapStrings(t.value, (text, path) => {
      for (const m of text.matchAll(re)) {
        if (total >= MAX_HITS) break;
        total += 1;
        hits.push({
          path: path.join(' › '),
          before: text.slice(Math.max(0, m.index - 40), m.index),
          match: m[0],
          after: text.slice(m.index + m[0].length, m.index + m[0].length + 40),
        });
      }
      return text;
    });
    if (hits.length) groups.push({ key: t.key, title: t.title, link: t.link, hits });
  }
  return { ok: true, groups, total, capped: total >= MAX_HITS };
}

export async function replaceText(term, replacement, opts = {}, keys = []) {
  const [user, err] = await guard();
  if (err) return { ok: false, error: err };
  term = String(term || '');
  replacement = String(replacement ?? '');
  if (term.trim().length < 2) return { ok: false, error: 'Type at least 2 characters.' };
  if (/^\s*(javascript|data|vbscript):/i.test(replacement)) return { ok: false, error: 'That replacement is not allowed.' };
  const wanted = new Set(keys);
  const re = pattern(term, opts);
  let changedItems = 0;
  let changedTexts = 0;

  for (const t of await loadTargets()) {
    if (!wanted.has(t.key)) continue;
    if (t.entity === 'setting' && !hasRole(user.role, 'super_admin')) continue;
    let count = 0;
    const next = mapStrings(t.value, (text) => text.replace(re, () => { count += 1; return replacement; }));
    if (!count) continue;
    changedItems += 1;
    changedTexts += count;
    const note = { replace: { term, replacement } };

    if (t.entity === 'section') {
      await prisma.revision.create({ data: { entity: 'section', entityId: t.id, data: { label: t.row.label, data: t.row.data, ...note }, userId: user.id } });
      await prisma.section.update({ where: { id: t.id }, data: { data: next } });
    } else if (t.entity === 'page') {
      const r = t.row;
      await prisma.revision.create({ data: { entity: 'page', entityId: t.id, data: { title: r.title, slug: r.slug, seoTitle: r.seoTitle, seoDescription: r.seoDescription, published: r.published, ...note }, userId: user.id } });
      await prisma.page.update({ where: { id: t.id }, data: { title: next.title || r.title, seoTitle: next.seoTitle || null, seoDescription: next.seoDescription || null } });
    } else if (t.entity === 'product') {
      const { createdAt, updatedAt, ...before } = t.row;
      await prisma.revision.create({ data: { entity: 'product', entityId: t.id, data: { ...before, ...note }, userId: user.id } });
      await prisma.product.update({ where: { id: t.id }, data: next });
    } else if (t.entity === 'setting') {
      await prisma.revision.create({ data: { entity: 'setting', entityId: t.id, data: t.row.value, userId: user.id } });
      await prisma.setting.update({ where: { key: t.id }, data: { value: next } });
    }
  }

  if (changedItems) {
    refreshSite();
    revalidatePath('/admin', 'layout');
  }
  return { ok: true, changedItems, changedTexts };
}
