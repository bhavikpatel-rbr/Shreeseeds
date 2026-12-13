import { NextResponse } from 'next/server';
import { getCurrentUser, hasRole } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import { BUILT_IN_IMAGES, deleteUpload, listUploads, saveUpload } from '../../../../lib/media';

export const dynamic = 'force-dynamic';

const fail = (error, status = 400) => NextResponse.json({ ok: false, error }, { status });

async function authorise(req, minRole) {
  const user = await getCurrentUser();
  if (!user) return [null, fail('Please log in again.', 401)];
  if (!hasRole(user.role, minRole)) return [null, fail('You do not have permission to do this.', 403)];
  // Only accept writes coming from this site's own pages.
  if (req.method !== 'GET') {
    const origin = req.headers.get('origin');
    if (!origin || new URL(origin).host !== req.headers.get('host')) return [null, fail('Request blocked.', 403)];
  }
  return [user, null];
}

/** Where each photo URL is used: page sections, products and settings. */
async function usageMap() {
  const [sections, products, settings] = await Promise.all([
    prisma.section.findMany({ select: { data: true, page: { select: { title: true } } } }),
    prisma.product.findMany({ select: { image: true, name: true } }),
    prisma.setting.findMany(),
  ]);
  const places = [
    ...sections.map((s) => ({ text: JSON.stringify(s.data), where: `Page: ${s.page.title}` })),
    ...products.map((p) => ({ text: p.image, where: `Product: ${p.name}` })),
    ...settings.map((s) => ({ text: JSON.stringify(s.value), where: `Settings: ${s.key}` })),
  ];
  return (url) => [...new Set(places.filter((p) => p.text.includes(url)).map((p) => p.where))];
}

export async function GET(req) {
  const [, err] = await authorise(req, 'editor');
  if (err) return err;
  const [uploads, usedIn] = await Promise.all([listUploads(), usageMap()]);
  return NextResponse.json({
    ok: true,
    builtIn: BUILT_IN_IMAGES.map((url) => ({ url, name: url.slice(1), builtIn: true, usedIn: usedIn(url) })),
    uploads: uploads.map((f) => ({ ...f, usedIn: usedIn(f.url) })),
  });
}

export async function POST(req) {
  const [user, err] = await authorise(req, 'editor');
  if (err) return err;
  const form = await req.formData().catch(() => null);
  const files = form ? form.getAll('files').filter((f) => typeof f === 'object') : [];
  if (!files.length) return fail('Choose at least one photo.');
  if (files.length > 20) return fail('Upload at most 20 photos at a time.');

  const saved = [];
  const errors = [];
  for (const file of files) {
    try {
      saved.push(await saveUpload(file));
    } catch (e) {
      errors.push(e.message);
    }
  }
  if (saved.length) {
    await prisma.revision.create({ data: { entity: 'media', entityId: 'upload', data: { files: saved.map((f) => f.name) }, userId: user.id } });
  }
  return NextResponse.json({ ok: saved.length > 0, saved, errors, error: errors[0] });
}

export async function DELETE(req) {
  const [user, err] = await authorise(req, 'admin');
  if (err) return err;
  const params = new URL(req.url).searchParams;
  const name = params.get('name') || '';
  const used = (await usageMap())(`/uploads/${name}`);
  if (used.length && params.get('force') !== '1') {
    return NextResponse.json({ ok: false, inUse: used, error: `This photo is still used in: ${used.join(', ')}` }, { status: 409 });
  }
  try {
    await deleteUpload(name);
  } catch (e) {
    return fail(e.code === 'ENOENT' ? 'That photo was already deleted.' : e.message);
  }
  await prisma.revision.create({ data: { entity: 'media', entityId: name, data: { deleted: true }, userId: user.id } });
  return NextResponse.json({ ok: true });
}
