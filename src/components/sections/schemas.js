// Edit-form definitions for every section type. The admin panel builds its forms
// from these, and uses `defaults` when a new section is added.
//
// Field types:
//   text, textarea      plain text (supports *accent* words where `accent: true`)
//   image               image URL (pick from library or paste a path)
//   link                { label, href }
//   select              one of `options` ([{ value, label }])
//   icon                one of the site icons
//   boolean             on / off
//   stringList          list of short texts
//   list                list of objects, each edited with `fields`
//   group               one nested object edited with `fields`

export const ICON_OPTIONS = ['sparkle', 'wheat', 'sprout', 'droplet', 'cotton', 'leaf', 'chili', 'flask', 'shield', 'truck', 'users', 'phone', 'mail', 'map', 'chat', 'check'];

export const IMAGE_LIBRARY = ['/hero_field.png', '/cotton_crop.png', '/castor_crop.png', '/cumin_crop.png', '/lab_research.png', '/shree-seeds-logo.png', '/logoshreeseed.png'];

export const CATEGORY_OPTIONS = [
  { value: 'cereals', label: 'Cereals' },
  { value: 'pulses', label: 'Pulses' },
  { value: 'oil', label: 'Oil Seeds' },
  { value: 'fibre', label: 'Fibre' },
  { value: 'vegetables', label: 'Vegetables' },
  { value: 'spices', label: 'Spices' },
];

const badge = { key: 'badge', label: 'Small label above the title', type: 'text' };
const title = { key: 'title', label: 'Title', type: 'text', accent: true };
const subtitle = { key: 'subtitle', label: 'Subtitle', type: 'textarea' };

export const SECTION_SCHEMAS = {
  hero: {
    label: 'Hero banner',
    group: 'Home',
    description: 'Large photo banner with headline, buttons and highlight cards.',
    fields: [
      { key: 'image', label: 'Background photo', type: 'image' },
      {
        key: 'tags', label: 'Small tags above the headline', type: 'list', itemLabel: 'Tag',
        fields: [
          { key: 'text', label: 'Text', type: 'text' },
          { key: 'style', label: 'Style', type: 'select', options: [{ value: 'glass', label: 'Glass' }, { value: 'lime', label: 'Lime (highlight)' }] },
          { key: 'icon', label: 'Icon (optional)', type: 'icon', optional: true },
        ],
      },
      { key: 'titleLines', label: 'Headline lines (one per line)', type: 'stringList', accent: true, itemLabel: 'Line' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'primaryButton', label: 'Main button', type: 'link' },
      { key: 'secondaryButton', label: 'Second button', type: 'link' },
      {
        key: 'cards', label: 'Highlight cards (right side)', type: 'list', itemLabel: 'Card',
        fields: [
          { key: 'big', label: 'Big text', type: 'text', accent: true },
          { key: 'small', label: 'Small text', type: 'text' },
          { key: 'style', label: 'Style', type: 'select', options: [{ value: 'glass', label: 'Glass' }, { value: 'lime', label: 'Lime' }] },
        ],
      },
    ],
    defaults: {
      image: '/hero_field.png',
      tags: [{ text: 'New', style: 'lime', icon: 'sparkle' }],
      titleLines: ['Your headline', 'goes *here.*'],
      description: 'A short description of this banner.',
      primaryButton: { label: 'Explore Seeds', href: '/products' },
      secondaryButton: { label: 'Contact us', href: '/contact' },
      cards: [],
    },
  },

  marquee: {
    label: 'Scrolling words',
    group: 'Home',
    description: 'A moving strip of words (e.g. crop names).',
    fields: [{ key: 'items', label: 'Words', type: 'stringList', itemLabel: 'Word' }],
    defaults: { items: ['Cotton', 'Castor', 'Cumin', 'Groundnut'] },
  },

  categoryBento: {
    label: 'Category cards (bento grid)',
    group: 'Home',
    description: 'Grid of clickable category cards in mixed sizes and colours.',
    fields: [
      badge, title, subtitle,
      {
        key: 'items', label: 'Cards', type: 'list', itemLabel: 'Card', titleKey: 'title',
        fields: [
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'text', label: 'Text', type: 'textarea' },
          { key: 'crops', label: 'Crops line', type: 'text' },
          { key: 'category', label: 'Opens catalog category', type: 'select', options: CATEGORY_OPTIONS },
          { key: 'icon', label: 'Icon', type: 'icon' },
          { key: 'style', label: 'Card style', type: 'select', options: [{ value: 'light', label: 'White' }, { value: 'lime', label: 'Lime' }, { value: 'dark', label: 'Dark green' }, { value: 'image', label: 'Photo' }] },
          { key: 'image', label: 'Photo (for photo style)', type: 'image', optional: true },
          { key: 'size', label: 'Size', type: 'select', options: [{ value: 'normal', label: 'Normal' }, { value: 'wide', label: 'Wide (2 columns)' }, { value: 'tall', label: 'Tall (2 rows)' }, { value: 'large', label: 'Large (2×2)' }] },
        ],
      },
    ],
    defaults: {
      badge: 'Categories',
      title: 'Our *categories*',
      subtitle: '',
      items: [{ title: 'Category', text: 'Short description.', crops: '', category: 'cereals', icon: 'sprout', style: 'light', size: 'normal' }],
    },
  },

  stats: {
    label: 'Numbers strip',
    group: 'Home',
    description: 'A row of big numbers with labels.',
    fields: [
      {
        key: 'items', label: 'Numbers', type: 'list', itemLabel: 'Number', titleKey: 'label',
        fields: [
          { key: 'value', label: 'Value', type: 'text', accent: true },
          { key: 'label', label: 'Label', type: 'text' },
        ],
      },
    ],
    defaults: { items: [{ value: '100*%*', label: 'Label' }, { value: '2022', label: 'Label' }] },
  },

  featuredProducts: {
    label: 'Featured products',
    group: 'Home',
    description: 'Photo cards highlighting top products.',
    fields: [
      badge, title,
      { key: 'button', label: 'Button next to the title', type: 'link' },
      { key: 'cardButtonLabel', label: 'Card button text', type: 'text' },
      {
        key: 'items', label: 'Cards', type: 'list', itemLabel: 'Product', titleKey: 'name',
        fields: [
          { key: 'name', label: 'Name', type: 'text' },
          { key: 'tag', label: 'Tag on photo', type: 'text' },
          { key: 'image', label: 'Photo', type: 'image' },
          { key: 'text', label: 'Description', type: 'textarea' },
          { key: 'metric', label: 'Highlight value (e.g. 48%+)', type: 'text' },
          { key: 'metricLabel', label: 'Highlight label', type: 'text' },
          { key: 'category', label: 'Opens catalog category', type: 'select', options: CATEGORY_OPTIONS },
        ],
      },
    ],
    defaults: {
      badge: 'Featured', title: 'Top *picks*', button: { label: 'View catalog', href: '/products' }, cardButtonLabel: 'View details',
      items: [{ name: 'Product name', tag: 'Category', image: '/cotton_crop.png', text: 'Short description.', metric: '', metricLabel: '', category: 'fibre' }],
    },
  },

  featureList: {
    label: 'Photo + numbered points',
    group: 'Home',
    description: 'A photo on one side and a numbered list of points on the other.',
    fields: [
      badge, title,
      { key: 'image', label: 'Photo', type: 'image' },
      {
        key: 'imageCaption', label: 'Caption on the photo', type: 'group',
        fields: [
          { key: 'icon', label: 'Icon', type: 'icon' },
          { key: 'title', label: 'Caption title', type: 'text' },
          { key: 'text', label: 'Caption text', type: 'text' },
        ],
      },
      {
        key: 'items', label: 'Points', type: 'list', itemLabel: 'Point', titleKey: 'title',
        fields: [
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'text', label: 'Text', type: 'textarea' },
        ],
      },
      { key: 'button', label: 'Button', type: 'link' },
    ],
    defaults: {
      badge: 'Why us', title: 'Why *choose* us', image: '/lab_research.png',
      imageCaption: { icon: 'flask', title: '', text: '' },
      items: [{ title: 'Point', text: 'Explanation.' }],
      button: { label: '', href: '' },
    },
  },

  chatbot: {
    label: 'Chat assistant',
    group: 'Home',
    description: 'Simple Q&A chat box with suggested questions and keyword replies.',
    fields: [
      badge, title,
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'botName', label: 'Assistant name', type: 'text' },
      { key: 'status', label: 'Status line', type: 'text' },
      { key: 'greeting', label: 'First message', type: 'textarea' },
      { key: 'placeholder', label: 'Input placeholder', type: 'text' },
      { key: 'questions', label: 'Suggested questions', type: 'stringList', itemLabel: 'Question' },
      {
        key: 'replies', label: 'Replies (shown when a question contains a keyword)', type: 'list', itemLabel: 'Reply', titleKey: 'text',
        fields: [
          { key: 'keywords', label: 'Keywords', type: 'stringList', itemLabel: 'Keyword' },
          { key: 'text', label: 'Reply text', type: 'textarea' },
        ],
      },
      { key: 'fallback', label: 'Reply when nothing matches', type: 'textarea' },
    ],
    defaults: {
      badge: 'Support', title: 'Ask *us*', description: '', botName: 'Assistant', status: 'Online', greeting: 'Namaste! How can I help?',
      placeholder: 'Type a question…', questions: [], replies: [], fallback: 'Please contact us on WhatsApp for details.',
    },
  },

  pageHeader: {
    label: 'Page title header',
    group: 'Content',
    description: 'Big centred page title with a label and description.',
    fields: [
      badge,
      { key: 'title', label: 'Page title', type: 'text', accent: true },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'descriptionStyle', label: 'Description style', type: 'select', options: [{ value: 'normal', label: 'Normal' }, { value: 'serif', label: 'Large italic (slogan)' }] },
    ],
    defaults: { badge: 'New page', title: 'Page *title*', description: 'A short introduction.', descriptionStyle: 'normal' },
  },

  imageText: {
    label: 'Photo + text',
    group: 'Content',
    description: 'A photo next to a text block with paragraphs and a checklist.',
    fields: [
      { key: 'image', label: 'Photo', type: 'image' },
      { key: 'imageAlt', label: 'Photo description (for accessibility)', type: 'text' },
      { key: 'imagePosition', label: 'Photo side', type: 'select', options: [{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }] },
      {
        key: 'caption', label: 'Caption on the photo (optional)', type: 'group',
        fields: [
          { key: 'icon', label: 'Icon', type: 'icon' },
          { key: 'title', label: 'Caption title', type: 'text' },
          { key: 'text', label: 'Caption text', type: 'text' },
        ],
      },
      title,
      { key: 'lead', label: 'Lead sentence (bold)', type: 'textarea' },
      { key: 'paragraphs', label: 'Paragraphs', type: 'stringList', multiline: true, itemLabel: 'Paragraph' },
      { key: 'checklist', label: 'Checklist', type: 'stringList', itemLabel: 'Item' },
    ],
    defaults: {
      image: '/hero_field.png', imageAlt: '', imagePosition: 'left', caption: { icon: 'sparkle', title: '', text: '' },
      title: 'Section *title*', lead: '', paragraphs: ['Write your text here.'], checklist: [],
    },
  },

  statCards: {
    label: 'Number cards',
    group: 'Content',
    description: 'Cards with a big number, title and text.',
    fields: [
      badge, title, subtitle,
      {
        key: 'items', label: 'Cards', type: 'list', itemLabel: 'Card', titleKey: 'title',
        fields: [
          { key: 'value', label: 'Number', type: 'text' },
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'text', label: 'Text', type: 'textarea' },
        ],
      },
    ],
    defaults: { badge: 'Numbers', title: 'Our *numbers*', subtitle: '', items: [{ value: '100%', title: 'Title', text: 'Text' }] },
  },

  timeline: {
    label: 'Steps timeline',
    group: 'Content',
    description: 'Numbered steps one below the other.',
    fields: [
      badge, title, subtitle,
      {
        key: 'items', label: 'Steps', type: 'list', itemLabel: 'Step', titleKey: 'title',
        fields: [
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'text', label: 'Text', type: 'textarea' },
        ],
      },
    ],
    defaults: { badge: 'Process', title: 'How it *works*', subtitle: '', items: [{ title: 'Step one', text: 'Explanation.' }] },
  },

  missionVision: {
    label: 'Mission / vision boxes',
    group: 'Content',
    description: 'One or two boxes, each with a title and a checklist.',
    fields: [
      {
        key: 'blocks', label: 'Boxes', type: 'list', itemLabel: 'Box', titleKey: 'title',
        fields: [
          { key: 'title', label: 'Title', type: 'text', accent: true },
          { key: 'style', label: 'Style', type: 'select', options: [{ value: 'dark', label: 'Dark green' }, { value: 'light', label: 'White' }] },
          { key: 'items', label: 'Points', type: 'stringList', multiline: true, itemLabel: 'Point' },
        ],
      },
    ],
    defaults: { blocks: [{ title: 'Our *mission*', style: 'dark', items: ['Point one'] }, { title: 'Our *vision*', style: 'light', items: ['Point one'] }] },
  },

  numberedCards: {
    label: 'Numbered cards',
    group: 'Content',
    description: 'Cards numbered 01, 02, 03 with a title and text.',
    fields: [
      badge, title, subtitle,
      {
        key: 'items', label: 'Cards', type: 'list', itemLabel: 'Card', titleKey: 'title',
        fields: [
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'text', label: 'Text', type: 'textarea' },
        ],
      },
    ],
    defaults: { badge: 'Values', title: 'What we *stand for*', subtitle: '', items: [{ title: 'Title', text: 'Text' }] },
  },

  faq: {
    label: 'FAQ',
    group: 'Content',
    description: 'Questions that open to show the answer.',
    fields: [
      badge, title, subtitle,
      {
        key: 'items', label: 'Questions', type: 'list', itemLabel: 'Question', titleKey: 'question',
        fields: [
          { key: 'question', label: 'Question', type: 'text' },
          { key: 'answer', label: 'Answer', type: 'textarea' },
        ],
      },
    ],
    defaults: { badge: 'FAQ', title: 'Frequently asked *questions*', subtitle: '', items: [{ question: 'Question?', answer: 'Answer.' }] },
  },

  contactForm: {
    label: 'Contact details + form',
    group: 'Forms',
    description: 'Contact cards, office address and the enquiry form. Address and phone come from Site Settings.',
    fields: [
      {
        key: 'cards', label: 'Contact cards', type: 'list', itemLabel: 'Card', titleKey: 'title',
        fields: [
          { key: 'icon', label: 'Icon', type: 'icon' },
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'value', label: 'Main value', type: 'text' },
          { key: 'href', label: 'Link (tel:, mailto: or URL — optional)', type: 'text' },
          { key: 'text', label: 'Small text', type: 'text' },
        ],
      },
      { key: 'addressTitle', label: 'Address box title', type: 'text' },
      { key: 'formTitle', label: 'Form title', type: 'text', accent: true },
      { key: 'formDescription', label: 'Form description', type: 'textarea' },
      { key: 'cropOptions', label: 'Crop dropdown options', type: 'stringList', itemLabel: 'Option' },
      { key: 'submitLabel', label: 'Submit button text', type: 'text' },
      { key: 'successTitle', label: 'Success title', type: 'text' },
      { key: 'successText', label: 'Success message', type: 'textarea' },
    ],
    defaults: {
      cards: [], addressTitle: 'Registered Office Address', formTitle: 'Send us a *message*', formDescription: '',
      cropOptions: ['Cotton', 'Cumin'], submitLabel: 'Submit', successTitle: 'Thank you!', successText: 'We will contact you shortly.',
    },
  },

  productCatalog: {
    label: 'Product catalog',
    group: 'Forms',
    description: 'Filterable product grid with the price-request form. Products are managed under Products.',
    fields: [
      { key: 'allLabel', label: '"All" tab text', type: 'text' },
      {
        key: 'categories', label: 'Category tabs', type: 'list', itemLabel: 'Tab', titleKey: 'label',
        fields: [
          { key: 'id', label: 'Category', type: 'select', options: CATEGORY_OPTIONS },
          { key: 'label', label: 'Tab text', type: 'text' },
        ],
      },
      {
        key: 'specLabels', label: 'Spec labels on cards', type: 'group',
        fields: [
          { key: 'yield', label: 'Yield label', type: 'text' },
          { key: 'spacing', label: 'Spacing label', type: 'text' },
          { key: 'duration', label: 'Duration label', type: 'text' },
          { key: 'packaging', label: 'Pack size label', type: 'text' },
        ],
      },
      { key: 'buttonLabel', label: 'Card button text', type: 'text' },
      { key: 'emptyTitle', label: 'Empty category title', type: 'text' },
      { key: 'emptyText', label: 'Empty category text', type: 'textarea' },
    ],
    defaults: {
      allLabel: 'All Crops', categories: CATEGORY_OPTIONS.map((c) => ({ id: c.value, label: c.label })),
      specLabels: { yield: 'Expected Yield', spacing: 'Spacing', duration: 'Duration', packaging: 'Pack Size' },
      buttonLabel: 'Request Price', emptyTitle: 'Coming soon', emptyText: 'Contact us for seasonal updates.',
    },
  },
};

export const SECTION_GROUPS = ['Home', 'Content', 'Forms'];

/** A fresh copy of the default data for a new section. */
export const defaultDataFor = (type) => structuredClone(SECTION_SCHEMAS[type]?.defaults ?? {});

/** Empty value for a field when adding a list item. */
export function emptyValue(field) {
  switch (field.type) {
    case 'list':
    case 'stringList':
      return [];
    case 'link':
      return { label: '', href: '' };
    case 'boolean':
      return false;
    case 'select':
      return field.options?.[0]?.value ?? '';
    case 'icon':
      return field.optional ? '' : 'sparkle';
    case 'group':
      return Object.fromEntries(field.fields.map((f) => [f.key, emptyValue(f)]));
    default:
      return '';
  }
}

// ---------------------------------------------------------------- products

export const PRODUCT_FIELDS = [
  { key: 'name', label: 'Product name', type: 'text' },
  { key: 'category', label: 'Category (catalog tab)', type: 'select', options: CATEGORY_OPTIONS },
  { key: 'categoryLabel', label: 'Category label on the card', type: 'text' },
  { key: 'image', label: 'Photo', type: 'image' },
  { key: 'benefits', label: 'Description / key benefits', type: 'textarea' },
  { key: 'cropsRepresented', label: 'Crops in this range', type: 'text' },
  { key: 'yield', label: 'Expected yield', type: 'text' },
  { key: 'duration', label: 'Duration', type: 'text' },
  { key: 'spacing', label: 'Spacing', type: 'text' },
  { key: 'seedRate', label: 'Seed rate', type: 'text' },
  { key: 'packaging', label: 'Pack size', type: 'text' },
  { key: 'featured', label: 'Featured product', type: 'boolean' },
  { key: 'visible', label: 'Show on the website', type: 'boolean' },
];

export const CATEGORY_LABELS = {
  cereals: 'Cereal Crop Seeds', pulses: 'Pulses Crop Seeds', oil: 'Oil Seeds Crop', fibre: 'Fibre Crop Seeds', vegetables: 'Vegetable Crop Seeds', spices: 'Spices Crop Seeds',
};

export const newProduct = () => ({
  name: 'New seed variety', category: 'cereals', categoryLabel: CATEGORY_LABELS.cereals, image: '/hero_field.png',
  benefits: '', cropsRepresented: '', yield: '', duration: '', spacing: '', seedRate: '', packaging: '', featured: false, visible: false,
});

// ---------------------------------------------------------------- site settings

export const SETTINGS_SCHEMAS = {
  brand: {
    label: 'Brand',
    description: 'Company name, logo and slogans used across the website.',
    fields: [
      { key: 'name', label: 'Short name', type: 'text' },
      { key: 'legalName', label: 'Legal name (footer copyright)', type: 'text' },
      { key: 'logo', label: 'Logo', type: 'image' },
      { key: 'sloganGu', label: 'Gujarati slogan (mobile menu)', type: 'text' },
      { key: 'sloganEn', label: 'English slogan', type: 'text' },
      { key: 'mantra', label: 'Mantra (footer)', type: 'text' },
      { key: 'established', label: 'Year established', type: 'text' },
    ],
  },
  contact: {
    label: 'Contact',
    description: 'Phone, WhatsApp, email and address — used in the menu, footer, WhatsApp button and contact page.',
    fields: [
      { key: 'phone', label: 'Phone for calling (with country code, e.g. +918488893723)', type: 'text' },
      { key: 'phoneDisplay', label: 'Phone as shown (e.g. +91 84888 93723)', type: 'text' },
      { key: 'whatsapp', label: 'WhatsApp number (digits only, with country code)', type: 'text' },
      { key: 'whatsappMessage', label: 'Ready-made WhatsApp message', type: 'textarea' },
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'address', label: 'Full address', type: 'textarea' },
      { key: 'city', label: 'City / state', type: 'text' },
      { key: 'hours', label: 'Business hours', type: 'text' },
      { key: 'mapUrl', label: 'Google Maps link', type: 'text' },
    ],
  },
  social: {
    label: 'Social',
    description: 'Leave a link empty to hide its icon.',
    fields: [
      { key: 'facebook', label: 'Facebook page link', type: 'text' },
      { key: 'instagram', label: 'Instagram link', type: 'text' },
    ],
  },
  navigation: {
    label: 'Menu',
    description: 'Links in the top menu (and the footer “Explore” list).',
    fields: [
      {
        key: 'items', label: 'Menu links', type: 'list', itemLabel: 'Link', titleKey: 'label',
        fields: [
          { key: 'label', label: 'Text', type: 'text' },
          { key: 'href', label: 'Address (e.g. /about)', type: 'text' },
        ],
      },
      { key: 'ctaLabel', label: 'Highlighted button text (empty = hide)', type: 'text' },
      { key: 'ctaHref', label: 'Highlighted button address', type: 'text' },
    ],
  },
  footer: {
    label: 'Footer',
    description: 'The dark area at the bottom of every page.',
    fields: [
      { key: 'ctaTitle', label: 'Big call-to-action line', type: 'textarea', accent: true },
      { key: 'ctaButton', label: 'Call-to-action button (opens WhatsApp)', type: 'text' },
      { key: 'description', label: 'Company description', type: 'textarea' },
      { key: 'newsletterTitle', label: 'Newsletter title', type: 'text' },
      { key: 'newsletterText', label: 'Newsletter text', type: 'textarea' },
      { key: 'wordmark', label: 'Large background word', type: 'text' },
    ],
  },
  seo: {
    label: 'SEO',
    description: 'How the website appears in Google and browser tabs.',
    fields: [
      { key: 'defaultTitle', label: 'Default title', type: 'text' },
      { key: 'titleTemplate', label: 'Title pattern for other pages (%s = page title)', type: 'text' },
      { key: 'description', label: 'Default description', type: 'textarea' },
      { key: 'keywords', label: 'Keywords', type: 'stringList', itemLabel: 'Keyword' },
      { key: 'siteUrl', label: 'Main website address (used by Google, e.g. https://www.shreeseedstech.com)', type: 'text' },
      { key: 'shareImage', label: 'Share image (shown in Google, WhatsApp and Facebook previews, 1200×630)', type: 'image' },
      { key: 'googleVerification', label: 'Google Search Console code (only the content="…" value)', type: 'text' },
      { key: 'bingVerification', label: 'Bing Webmaster code (only the content="…" value)', type: 'text' },
    ],
  },
};
