import { getSettings } from '../lib/content';
import { siteUrl } from '../lib/seo';

// /robots.txt — search engines may read the website, not the admin panel.
export default async function robots() {
  const url = siteUrl(await getSettings());
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }],
    sitemap: `${url}/sitemap.xml`,
    host: url,
  };
}
