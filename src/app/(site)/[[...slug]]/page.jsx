import { notFound } from 'next/navigation';
import SectionRenderer from '../../../components/sections/SectionRenderer';
import { getPage, getPageSlugs, getProducts, getSettings } from '../../../lib/content';

// Every public page (/, /products, /about, ... and any page added later in the
// admin panel) is rendered here from the sections stored in the database.

const toSlug = (params) => (params?.slug || []).join('/');

export async function generateStaticParams() {
  const slugs = await getPageSlugs();
  return slugs.map((slug) => ({ slug: slug ? slug.split('/') : [] }));
}

export async function generateMetadata({ params }) {
  const slug = toSlug(await params);
  const page = await getPage(slug);
  if (!page) return {};
  return {
    // The home page title is used as-is; other pages get the " | Shree Seeds Tech" template.
    title: slug === '' ? { absolute: page.seoTitle || page.title } : page.seoTitle || page.title,
    description: page.seoDescription || undefined,
  };
}

export default async function SitePage({ params }) {
  const slug = toSlug(await params);
  const page = await getPage(slug);
  if (!page) notFound();

  const needsProducts = page.sections.some((s) => s.type === 'productCatalog');
  const [settings, products] = await Promise.all([getSettings(), needsProducts ? getProducts() : null]);

  return <SectionRenderer sections={page.sections} settings={settings} products={products} />;
}
