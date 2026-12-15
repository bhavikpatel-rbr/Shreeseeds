// Default site content: every text, image and list currently shown on the site.
// `npm run db:seed` copies this into the database; after that the admin panel edits
// the database copy and this file is only the starting point / fallback.
//
// Text convention: wrap words in *asterisks* to show them in the italic serif accent
// font, e.g. "Top-selling *hybrids*".

export const DEFAULT_SETTINGS = {
  brand: {
    name: 'Shree Seeds Tech',
    legalName: 'Shree Seeds Tech LLP',
    logo: '/shree-seeds-logo.png',
    sloganGu: '“ખેડૂત નો ગર્વ, ખેતર ની શાન”',
    sloganEn: 'Sow better, grow higher',
    mantra: 'HAR KISHAN, HAMARE SATH.',
    established: '2022',
  },
  contact: {
    phone: '+918488893723',
    phoneDisplay: '+91 84888 93723',
    whatsapp: '918488893723',
    whatsappMessage: 'Namaste Shree Seeds Tech, I am interested in your hybrid seeds price list.',
    email: 'info@shreeseedstech.com',
    address: 'Shed no.6, Jay-6, Jay Industrial, Junagadh-Dhoraji Road, Makhiyala, Junagadh, Gujarat - 362011',
    city: 'Junagadh, Gujarat',
    hours: 'Mon – Sat · 9:00 AM – 6:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Makhiyala+Junagadh+Gujarat+362011',
  },
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
  },
  navigation: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Our Seeds', href: '/products' },
      { label: 'R&D', href: '/research' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    ctaLabel: 'Get a Quote',
    ctaHref: '/contact',
  },
  footer: {
    ctaTitle: "Sow better, *grow higher.* Let's plan your next season.",
    ctaButton: 'Talk to our team',
    description: "Shree Seeds Tech LLP is a leading provider of high quality, research-backed seeds designed to maximize yields and farmers' profitability. Estd. 2022.",
    newsletterTitle: 'Newsletter',
    newsletterText: 'Crop tips, seasonal sowing guides and new hybrid launches — straight to your inbox.',
    wordmark: 'Shree Seeds',
  },
  seo: {
    defaultTitle: 'Shree Seeds Tech | Hybrid Cotton, Castor & Cumin Seeds in Gujarat',
    titleTemplate: '%s | Shree Seeds Tech',
    description: 'Shree Seeds Tech LLP, Junagadh (Gujarat): research-backed hybrid seeds of cotton, castor, cumin, wheat, bajra, pulses and vegetables with high germination and yield. Dealer network across Gujarat.',
    keywords: ['Shree Seeds Tech', 'hybrid seeds Gujarat', 'cotton seeds Gujarat', 'BT cotton seeds', 'castor seeds', 'cumin seeds', 'jeera seeds', 'seed company Junagadh', 'hybrid bajra seeds', 'wheat seeds', 'કપાસ બિયારણ', 'એરંડા બિયારણ', 'જીરું બિયારણ', 'હાઇબ્રિડ બિયારણ'],
    siteUrl: 'https://shreeseeds.vercel.app',
    shareImage: '/og-image.png',
    googleVerification: '',
    bingVerification: '',
  },
};

const pageHeader = (badge, title, description, extra = {}) => ({ type: 'pageHeader', data: { badge, title, description, ...extra } });

export const DEFAULT_PAGES = [
  {
    slug: '',
    title: 'Home',
    seoTitle: 'Shree Seeds Tech | Premium Hybrid Seeds & Smart Agriculture',
    seoDescription: "Shree Seeds Tech is India's leading agricultural partner, providing next-generation hybrid seeds (Cotton, Castor, Cumin, Spices, Oil Seeds) with premium germination and high crop yield.",
    sections: [
      {
        type: 'hero',
        label: 'Hero',
        data: {
          image: '/hero_field.png',
          tags: [
            { text: 'Research-backed hybrids', style: 'lime', icon: 'sparkle' },
            { text: '“ખેડૂત નો ગર્વ, ખેતર ની શાન”', style: 'glass' },
          ],
          titleLines: ['Maximize yields,', "grow *farmers'*", '*profitability.*'],
          description: 'Premium hybrids and trusted varieties from Junagadh, Gujarat — bred for resilience, tested for germination, and delivered to every grower, season after season.',
          primaryButton: { label: 'Explore Seeds', href: '/products' },
          secondaryButton: { label: 'Our Story', href: '/about' },
          cards: [
            { big: '6 *crop*', small: 'categories of research seeds — cereals to spices', style: 'glass' },
            { big: 'All Gujarat', small: 'dealer network · direct farmer support since 2022', style: 'lime' },
          ],
        },
      },
      {
        type: 'marquee',
        label: 'Crop ticker',
        data: { items: ['Cotton', 'Castor', 'Cumin', 'Groundnut', 'Wheat', 'Bajra', 'Moong', 'Mustard', 'Okra', 'Coriander'] },
      },
      {
        type: 'categoryBento',
        label: 'Seed categories',
        data: {
          badge: 'Our seed categories',
          title: 'Six divisions, *one promise* — a better harvest.',
          subtitle: "Elite seed divisions across 6 major crop categories, selected for Gujarat's soils and climate.",
          items: [
            { category: 'cereals', title: 'Cereal Crops', icon: 'wheat', text: 'Robust cereal seeds with high starch concentration and early emergence.', crops: 'Wheat · Bajra · Maize · Sorghum · Rice', style: 'image', size: 'large', image: '/hero_field.png' },
            { category: 'pulses', title: 'Pulses', icon: 'sprout', text: 'High-protein legumes with excellent nitrogen fixation.', crops: 'Chana · Moong · Urad · Tur · Cow Pea', style: 'light', size: 'normal' },
            { category: 'oil', title: 'Oil Seeds', icon: 'droplet', text: 'Bred for higher oil extraction and multiple branching.', crops: 'Groundnut · Mustard · Sesame · Castor', style: 'lime', size: 'normal' },
            { category: 'fibre', title: 'Fibre Crops', icon: 'cotton', text: 'Premium hybrids with sturdy fibre and heavy bolls.', crops: 'Hybrid Cotton (Kapas)', style: 'dark', size: 'normal' },
            { category: 'vegetables', title: 'Vegetables', icon: 'leaf', text: 'High-germination seeds for colour, flavour and firmness.', crops: 'Okra · Cucumber · Gourds · Tomato', style: 'light', size: 'normal' },
            { category: 'spices', title: 'Spices', icon: 'chili', text: 'Aromatic cultivars with high essential-oil and wilt immunity.', crops: 'Cumin · Coriander · Fenugreek', style: 'image', size: 'wide', image: '/cumin_crop.png' },
          ],
        },
      },
      {
        type: 'stats',
        label: 'Quality numbers',
        data: {
          items: [
            { value: '98*%*', label: 'Genetic purity checked' },
            { value: '90*%+*', label: 'Germination power' },
            { value: '<8*%*', label: 'Seed moisture control' },
            { value: '*Est.* 2022', label: 'Junagadh, Gujarat' },
          ],
        },
      },
      {
        type: 'featuredProducts',
        label: 'Top-selling hybrids',
        data: {
          badge: 'Featured selection',
          title: 'Top-selling *hybrids*',
          button: { label: 'View full catalog', href: '/products' },
          cardButtonLabel: 'View details',
          items: [
            { category: 'fibre', tag: 'Fibre Crop', name: 'Premium Hybrid Cotton', image: '/cotton_crop.png', text: 'Excellent sucking-pest tolerance, bold boll retention and robust yield performance.', metric: '12–15 q', metricLabel: 'per acre' },
            { category: 'oil', tag: 'Oil Seeds', name: 'Super Hybrid Castor', image: '/castor_crop.png', text: 'Lush branching spikes, optimised for Gujarat clay-loam soils.', metric: '48%+', metricLabel: 'oil content' },
            { category: 'spices', tag: 'Spices', name: 'Gold Cumin (Jeera)', image: '/cumin_crop.png', text: 'Outstanding aroma, strong fusarium-wilt resistance and rapid early growth.', metric: '105–115', metricLabel: 'days to harvest' },
          ],
        },
      },
      {
        type: 'featureList',
        label: 'Why Shree Seeds',
        data: {
          badge: 'Why Shree Seeds',
          title: 'From *lab* to *field*, quality at every step.',
          image: '/lab_research.png',
          imageCaption: { icon: 'flask', title: 'In-house R&D lab', text: 'Viability assays & stress trials before every batch' },
          items: [
            { title: 'Elite parent selection', text: 'Parent strains hand-picked for disease tolerance, boll size and deep rooting.' },
            { title: 'Simulated stress trials', text: 'Seeds grown in chambers that mimic drought, water-logging and heat.' },
            { title: 'Moisture-barrier packaging', text: 'Multi-layer laminated bags keep embryo vigour high in storage and transport.' },
            { title: 'Agronomist on call', text: 'Send crop photos on WhatsApp — our field team suggests the right next step.' },
          ],
          button: { label: 'See our quality process', href: '/research' },
        },
      },
      {
        type: 'chatbot',
        label: 'Krishi AI chatbot',
        data: {
          badge: 'Farmer support',
          title: 'Ask *Krishi AI*, your virtual agronomist.',
          description: 'Instant answers on seed categories, sowing windows, spacing and pack availability.',
          botName: 'Krishi AI Assistant',
          status: 'Online · Shree Seeds Tech',
          placeholder: 'Ask about cumin, cotton, mustard…',
          greeting: 'Namaste! 🙏 Welcome to Shree Krishi AI. How can I help you choose the right research-backed seeds today?',
          questions: ['Which seed categories do you sell?', 'Tell me about your high-yield cotton', 'What is your mission and vision?'],
          replies: [
            { keywords: ['cotton', 'high-yield', 'yield'], text: 'Our hybrid cotton is bred to maximise yield (12–15 quintals/acre), with strong sucking-pest tolerance and heavy bolls (5.5–6 g). It performs well across Gujarat weather zones.' },
            { keywords: ['mission', 'vision', 'about'], text: 'Mission: deliver high quality, innovative and resilient seeds to farmers at an affordable price. Vision: a knowledgeable and prosperous farming community. Our mantra — HAR KISHAN, HAMARE SATH.' },
            { keywords: ['categor', 'sell', 'crop', 'seed'], text: 'We offer 6 categories: 1) Cereals (Wheat, Bajra, Maize, Sorghum, Rice) 2) Pulses (Chana, Moong, Urad, Tur, Cow Pea) 3) Oil Seeds (Groundnut, Mustard, Sesame, Castor) 4) Fibre (Cotton) 5) Vegetables (Okra, Cucumber, Gourds, Tomato) 6) Spices (Cumin, Coriander, Fenugreek).' },
          ],
          fallback: 'Thank you for asking! Shree Seeds Tech LLP offers 6 seed categories: Cereals, Pulses, Oil seeds, Fibre, Vegetables and Spices. Message us on WhatsApp (+91 84888 93723) for bulk pricing.',
        },
      },
    ],
  },
  {
    slug: 'products',
    title: 'Our Seeds',
    seoTitle: 'High-Yield Hybrid & Research Seeds Catalog',
    seoDescription: 'Explore our specialized high-yield seeds including hybrid Cotton, Castor, Cumin, Spices, Oilseeds, Pulses, and Vegetables developed under robust R&D standards.',
    sections: [
      pageHeader('Seed catalog', 'Research seed *varieties*', 'Specialised seeds developed under robust R&D standards to maximise yield and secure consistent germination.'),
      {
        type: 'productCatalog',
        label: 'Product catalog',
        data: {
          allLabel: 'All Crops',
          categories: [
            { id: 'cereals', label: 'Cereals' },
            { id: 'pulses', label: 'Pulses' },
            { id: 'oil', label: 'Oil Seeds' },
            { id: 'fibre', label: 'Fibre' },
            { id: 'vegetables', label: 'Vegetables' },
            { id: 'spices', label: 'Spices' },
          ],
          specLabels: { yield: 'Expected Yield', spacing: 'Spacing', duration: 'Duration', packaging: 'Pack Size' },
          buttonLabel: 'Request Price',
          emptyTitle: 'Varieties Commencing Soon',
          emptyText: 'We are finalising laboratory assays for this crop division. Contact our sales coordinators for seasonal updates.',
        },
      },
    ],
  },
  {
    slug: 'research',
    title: 'R&D',
    seoTitle: 'R&D, Biotechnology & Seed Quality Testing Laboratory',
    seoDescription: 'Learn about our state-of-the-art agricultural research, biotechnology testing, seed quality standards, and germination assays.',
    sections: [
      pageHeader('R&D lab technology', 'Where *science* meets crop abundance', 'Farmer prosperity begins in the laboratory. Our R&D wing breeds seed varieties designed for modern farming challenges.'),
      {
        type: 'imageText',
        label: 'Lab introduction',
        data: {
          image: '/lab_research.png',
          imageAlt: 'Shree Seeds research laboratory',
          caption: null,
          title: 'Bred locally, *tested* rigorously.',
          paragraphs: ["We coordinate with agricultural institutions in India to develop varieties that handle Gujarat's heat, erratic monsoons and regional pest pressure — and we never bypass a quality parameter."],
          checklist: ['IS/ISO quality standard', '100% non-GMO hybrids', 'Batch-numbered, traceable packets'],
        },
      },
      {
        type: 'statCards',
        label: 'Quality pillars',
        data: {
          badge: 'Scientific pillars',
          title: 'Our quality *standards*',
          subtitle: 'Four fundamental criteria every batch must pass before it reaches a farmer.',
          items: [
            { value: '98%', title: 'Genetic Purity', text: 'Checked using advanced leaf profiling to eliminate variation in crop maturity or growth height.' },
            { value: '90%', title: 'Germination Power', text: 'Superior sprout count under soil-bed conditions for rapid, uniform field coverage.' },
            { value: '100%', title: 'Fungus Protection', text: 'Pre-treated with eco-friendly seed dressings against root rot and damping-off.' },
            { value: '<8%', title: 'Moisture Control', text: 'Calibrated moisture levels to avoid metabolic drop-off and keep seeds alive longer.' },
          ],
        },
      },
      {
        type: 'timeline',
        label: 'Inspection steps',
        data: {
          badge: 'The Shree journey',
          title: 'Seed quality *inspection* steps',
          subtitle: 'How we turn genetic research into farmer success, step by step.',
          items: [
            { title: 'Genetic Parent Strain Selection', text: 'Our breeders handpick elite parent strains from diverse Indian microclimates to combine robust genetic traits: disease tolerance, high boll size and vigorous deep rooting.' },
            { title: 'Biotech Viability Assays', text: 'Inside our sterile testing labs, seeds undergo strict physiological assays. We measure enzyme activity and speed of root emergence to ensure high vigour, not just basic germination.' },
            { title: 'Simulated Stress Trials', text: 'Before any batch is cleared for commercial scaling, sample seeds are grown in climate chambers that mimic harsh droughts, water-logging and intense temperatures.' },
            { title: 'Protective Smart Packaging', text: 'Approved hybrid seeds are sealed in multi-layer laminated moisture-barrier bags with special inner lining to preserve embryo vigour in storage and transport.' },
          ],
        },
      },
    ],
  },
  {
    slug: 'about',
    title: 'About',
    seoTitle: 'About Our Mission & Agricultural Journey',
    seoDescription: 'Shree Seeds Tech LLP was established with a vision to empower Indian farmers with resilient, high-performance hybrid seeds. Read our story and mission.',
    sections: [
      pageHeader('Established 2022', 'Cultivating a stronger *future* for Indian agriculture', '“ખેડૂત નો ગર્વ, ખેતર ની શાન”', { descriptionStyle: 'serif' }),
      {
        type: 'imageText',
        label: 'Our story',
        data: {
          image: '/hero_field.png',
          imageAlt: 'Fields sown with Shree Seeds',
          caption: { icon: 'sparkle', title: 'HAR KISHAN, HAMARE SATH.', text: 'Sow better, grow higher.' },
          title: 'Our *story*',
          lead: "Shree Seeds Tech LLP is a leading provider of high quality, research-backed seeds designed to maximise yields and farmers' profitability.",
          paragraphs: [
            'Established in 2022, we breed and select high-performance varieties that excel in diverse microclimates. By investing in local breeding trials, we create seeds that are resilient to weather fluctuations and deliver superior harvests.',
            'From our headquarters in Junagadh, Gujarat, we have built a statewide dealer network. Our agronomists work directly with farmers to guide sowing layouts and ensure successful seasons.',
          ],
          checklist: [],
        },
      },
      {
        type: 'missionVision',
        label: 'Mission & vision',
        data: {
          blocks: [
            {
              title: 'Our *mission*',
              style: 'dark',
              items: [
                'Revolutionise and deliver high quality, innovative and resilient seeds to farmers.',
                'Enhance agricultural productivity, sustainability and food security.',
                'Consistently upgrade the technology available to the farming community.',
                'Make high quality seeds available at the right time and at an affordable price.',
              ],
            },
            {
              title: 'Our *vision*',
              style: 'light',
              items: [
                'A knowledgeable and prosperous farming community, with us as a major contributor through quality seeds.',
                'A dedicated approach to always deliver quality and service of global standards.',
                'Acquire and apply the latest technologies to raise productivity and serve farmers directly.',
              ],
            },
          ],
        },
      },
      {
        type: 'numberedCards',
        label: 'Our principles',
        data: {
          badge: 'What we stand for',
          title: 'The principles we *grow by*',
          subtitle: 'Agricultural science combined with local, personal service.',
          items: [
            { title: 'Farmer-first profitability', text: 'Our success is tied to the profitability of farmers planting our seeds. We keep margins fair to offer global quality at local prices.' },
            { title: 'Resilient hybrid breeding', text: 'We focus on seeds that resist regional diseases, dry spells and climatic swings — securing harvests season after season.' },
            { title: 'Uncompromising testing', text: 'Every bag carries certified germination vigour, verified inside our climate chambers before it ships.' },
          ],
        },
      },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact',
    seoTitle: 'Contact Our Sowing Desk & Sales Coordinators',
    seoDescription: 'Get in touch with our Junagadh office. Contact us for bulk dealerships, direct wholesale bookings, or hybrid seed consultations.',
    sections: [
      pageHeader('Connect with us', "Let's grow *together*", 'Farmer looking for sowing guidance, or a retailer interested in a dealership — our Junagadh team is a call away.'),
      {
        type: 'contactForm',
        label: 'Contact details & form',
        data: {
          cards: [
            { icon: 'phone', title: 'Call / WhatsApp Support', value: '+91 84888 93723', href: 'tel:+918488893723', text: 'Business Hours: Monday to Saturday, 9:00 AM – 6:00 PM' },
            { icon: 'mail', title: 'Email Support Desk', value: 'info@shreeseedstech.com', href: 'mailto:info@shreeseedstech.com', text: 'Write to us for dealership registrations and invoices.' },
            { icon: 'map', title: 'Dealer Distribution Network', value: 'All Over Gujarat', href: '', text: 'Supplying top seed divisions statewide.' },
          ],
          addressTitle: 'Registered Office Address',
          formTitle: 'Send us a *message*',
          formDescription: 'Fill in your details below, and our area representative will call you back within 24 hours.',
          cropOptions: ['Cereal Crops', 'Pulses Crops', 'Oil Seeds', 'Fibre Crops (Cotton)', 'Vegetable Crops', 'Spices Crops'],
          submitLabel: 'Submit Details',
          successTitle: 'Inquiry Sent Successfully!',
          successText: 'Our agricultural advisor will contact you shortly.',
        },
      },
      {
        type: 'faq',
        label: 'FAQ',
        data: {
          badge: 'Farmer guide',
          title: 'Frequently asked *questions*',
          subtitle: 'Quick answers regarding logistics, dealer status, and quality testing checks.',
          items: [
            { question: 'How can I buy Shree Seeds in bulk at wholesale rates?', answer: 'For wholesale purchases or regional dealership bookings, you can fill out our inquiry form or contact our Junagadh office directly via WhatsApp at +91 84888 93723. We provide special pricing certificates and custom cargo shipment arrangements.' },
            { question: 'Is your distributor network available all over Gujarat?', answer: 'Yes! Shree Seeds Tech LLP has a wide distributor and dealer network spread all over Gujarat (including Saurashtra, North, South, and Central Gujarat regions). We deliver seeds to local dealership stores in a timely manner.' },
            { question: 'What guarantees do you offer for seed germination?', answer: 'All commercial batches of Shree Seeds undergo high-performance moisture calibration and genetic sorting in our laboratory. We guarantee excellent germination rates under normal soil and irrigation settings. Each packet carries a verified batch number.' },
            { question: 'Can I get on-field agronomist assistance for crop diseases?', answer: 'Absolutely. Shree Seeds Tech supports a dedicated field-agronomy task force. Farmers planting our varieties can request on-field visits or send crop leaf photos via WhatsApp. Our agronomists will analyze and suggest proper fertilizers or bio-pesticides.' },
          ],
        },
      },
    ],
  },
];
