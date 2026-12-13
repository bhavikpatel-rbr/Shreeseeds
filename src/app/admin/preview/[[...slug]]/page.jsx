import { notFound } from 'next/navigation';
import ClientShell from '../../../../components/ClientShell';
import { requireUser } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import { getProducts, getSettings } from '../../../../lib/content';
import PreviewRenderer from './PreviewRenderer';
import './preview.css';

// The admin's live preview: the real page (drafts included), read straight
// from the database without the public cache.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Preview', robots: { index: false, follow: false } };

export default async function PreviewPage({ params }) {
  await requireUser('editor');
  const slug = ((await params).slug || []).join('/');
  const page = await prisma.page.findUnique({
    where: { slug },
    include: { sections: { where: { visible: true }, orderBy: { order: 'asc' } } },
  });
  if (!page) notFound();

  const needsProducts = page.sections.some((s) => s.type === 'productCatalog');
  const [settings, products] = await Promise.all([getSettings(), needsProducts ? getProducts() : null]);
  const sections = page.sections.map(({ id, type, label, data }) => ({ id, type, label, data }));

  return (
    <ClientShell settings={settings}>
      {!page.published && <div className="pv-draft">Draft — visitors cannot see this page yet</div>}
      <PreviewRenderer sections={sections} settings={settings} products={products} />
    </ClientShell>
  );
}
