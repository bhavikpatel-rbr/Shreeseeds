import { getPageSlugs, getSettings } from '../lib/content';
import { pagePath, siteUrl } from '../lib/seo';

// /sitemap.xml — every published page, so Google finds new pages quickly.
export default async function sitemap() {
  const [settings, slugs] = await Promise.all([getSettings(), getPageSlugs()]);
  const url = siteUrl(settings);
  return slugs
    .sort((a, b) => a.length - b.length)
    .map((slug) => ({
      url: url + pagePath(slug),
      changeFrequency: slug === '' || slug === 'products' ? 'weekly' : 'monthly',
      priority: slug === '' ? 1 : slug === 'products' ? 0.9 : 0.7,
    }));
}
