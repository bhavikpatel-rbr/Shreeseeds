import ClientShell from '../../components/ClientShell';
import { getSettings } from '../../lib/content';

export async function generateMetadata() {
  const { seo } = await getSettings();
  return {
    title: { default: seo.defaultTitle, template: seo.titleTemplate || '%s' },
    description: seo.description,
    keywords: seo.keywords,
  };
}

// Public website: navbar, footer and floating buttons around every page,
// all driven by the site settings stored in the database.
export default async function SiteLayout({ children }) {
  const settings = await getSettings();
  return <ClientShell settings={settings}>{children}</ClientShell>;
}
