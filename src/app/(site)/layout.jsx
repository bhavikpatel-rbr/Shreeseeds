import ClientShell from '../../components/ClientShell';
import { getSettings } from '../../lib/content';
import { jsonLdHtml, organizationJsonLd, siteUrl } from '../../lib/seo';

export async function generateMetadata() {
  const settings = await getSettings();
  const { seo, brand } = settings;
  const image = seo.shareImage || '/og-image.png';
  const other = seo.bingVerification ? { 'msvalidate.01': seo.bingVerification } : undefined;
  return {
    metadataBase: new URL(siteUrl(settings)),
    title: { default: seo.defaultTitle, template: seo.titleTemplate || '%s' },
    description: seo.description,
    keywords: seo.keywords,
    applicationName: brand.name,
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type: 'website',
      siteName: brand.name,
      locale: 'en_IN',
      title: seo.defaultTitle,
      description: seo.description,
      images: [{ url: image, width: 1200, height: 630, alt: brand.name }],
    },
    twitter: { card: 'summary_large_image', title: seo.defaultTitle, description: seo.description, images: [image] },
    verification: { google: seo.googleVerification || undefined, other },
    formatDetection: { telephone: true },
  };
}

// Public website: navbar, footer and floating buttons around every page,
// all driven by the site settings stored in the database.
export default async function SiteLayout({ children }) {
  const settings = await getSettings();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(organizationJsonLd(settings)) }} />
      <ClientShell settings={settings}>{children}</ClientShell>
    </>
  );
}
