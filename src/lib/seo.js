// Helpers for search engines: the site's main address and Google structured data.

/** The main public address, without a trailing slash (Admin → Site Settings → SEO). */
export function siteUrl(settings) {
  const fromSettings = settings?.seo?.siteUrl?.trim();
  if (fromSettings && /^https?:\/\//.test(fromSettings)) return fromSettings.replace(/\/+$/, '');
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return 'http://localhost:3000';
}

export const pagePath = (slug) => (slug ? `/${slug}` : '/');

// Placeholder links like "https://facebook.com" are not real profiles.
const realProfile = (url) => /^https?:\/\/[^/]+\/[^/\s]+/.test(url || '');

const DAYS = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };
const ORDER = Object.keys(DAYS);
function to24(t) {
  const m = String(t).trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!m) return null;
  let h = Number(m[1]);
  if (m[3]?.toLowerCase() === 'pm' && h < 12) h += 12;
  if (m[3]?.toLowerCase() === 'am' && h === 12) h = 0;
  return `${String(h).padStart(2, '0')}:${m[2] || '00'}`;
}
/** "Mon – Sat · 9:00 AM – 6:00 PM" → schema.org opening hours, or undefined. */
function openingHours(text) {
  const m = String(text || '').match(/(mon|tue|wed|thu|fri|sat|sun)\w*\s*[–-]\s*(mon|tue|wed|thu|fri|sat|sun)\w*.*?(\d{1,2}(?::\d{2})?\s*[ap]m)\s*[–-]\s*(\d{1,2}(?::\d{2})?\s*[ap]m)/i);
  if (!m) return undefined;
  const from = ORDER.indexOf(m[1].toLowerCase()), to = ORDER.indexOf(m[2].toLowerCase());
  const opens = to24(m[3]), closes = to24(m[4]);
  if (from < 0 || to < from || !opens || !closes) return undefined;
  return [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ORDER.slice(from, to + 1).map((d) => DAYS[d]), opens, closes }];
}

/** Business + website description for Google (JSON-LD). */
export function organizationJsonLd(settings) {
  const url = siteUrl(settings);
  const { brand = {}, contact = {}, social = {}, seo = {} } = settings;
  const abs = (u) => (u && u.startsWith('/') ? url + u : u);
  const postalCode = contact.address?.match(/\b\d{6}\b/)?.[0];
  const [locality, region] = String(contact.city || '').split(',').map((x) => x.trim());
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${url}/#business`,
      name: brand.name,
      legalName: brand.legalName,
      description: seo.description,
      url,
      logo: abs(brand.logo),
      image: abs(seo.shareImage || brand.logo),
      telephone: contact.phone,
      email: contact.email,
      foundingDate: brand.established,
      slogan: brand.sloganEn,
      address: contact.address ? {
        '@type': 'PostalAddress',
        streetAddress: contact.address,
        addressLocality: locality,
        addressRegion: region,
        postalCode,
        addressCountry: 'IN',
      } : undefined,
      areaServed: { '@type': 'State', name: 'Gujarat' },
      hasMap: contact.mapUrl,
      openingHoursSpecification: openingHours(contact.hours),
      sameAs: [social.facebook, social.instagram, social.youtube, social.linkedin, social.twitter].filter(realProfile),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${url}/#website`,
      name: brand.name,
      url,
      inLanguage: 'en-IN',
      publisher: { '@id': `${url}/#business` },
    },
  ];
}

export function breadcrumbJsonLd(settings, slug, title) {
  if (!slug) return null;
  const url = siteUrl(settings);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${url}/` },
      { '@type': 'ListItem', position: 2, name: title, item: url + pagePath(slug) },
    ],
  };
}

/** <script type="application/ld+json"> content, safe against "</script>" in text. */
export const jsonLdHtml = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
