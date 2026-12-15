import { notFound } from 'next/navigation';
import SectionRenderer from '../../../components/sections/SectionRenderer';
import { getPage, getPageSlugs, getProducts, getSettings } from '../../../lib/content';
import { breadcrumbJsonLd, jsonLdHtml, pagePath } from '../../../lib/seo';

// Every public page (/, /products, /about, ... and any page added later in the
// admin panel) is rendered here from the sections stored in the database.

const toSlug = (params) => (params?.slug || []).join('/');

export async function generateStaticParams() {
  const slugs = await getPageSlugs();
  return slugs.map((slug) => ({ slug: slug ? slug.split('/') : [] }));
}

export async function generateMetadata({ params }) {
  const slug = toSlug(await params);
  const [page, settings] = await Promise.all([getPage(slug), getSettings()]);
  if (!page) return {};
  const title = page.seoTitle || page.title;
  const image = settings.seo.shareImage || '/og-image.png';
  return {
    // The home page title is used as-is; other pages get the " | Shree Seeds Tech" template.
    title: slug === '' ? { absolute: title } : title,
    description: page.seoDescription || undefined,
    alternates: { canonical: pagePath(slug) },
    // Next.js replaces (not merges) the layout's openGraph, so repeat the shared parts here.
    openGraph: {
      type: 'website',
      siteName: settings.brand.name,
      locale: 'en_IN',
      url: pagePath(slug),
      title,
      description: page.seoDescription || settings.seo.description,
      images: [{ url: image, width: 1200, height: 630, alt: settings.brand.name }],
    },
  };
}

export default async function SitePage({ params }) {
  const slug = toSlug(await params);
  const page = await getPage(slug);
  if (!page) notFound();

  const needsProducts = page.sections.some((s) => s.type === 'productCatalog');
  const [settings, products] = await Promise.all([getSettings(), needsProducts ? getProducts() : null]);

  const crumbs = breadcrumbJsonLd(settings, slug, page.title);
  return (
    <>
      {crumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(crumbs) }} />}
      <SectionRenderer sections={page.sections} settings={settings} products={products} />
    </>
  );
}
