// Section type -> component. The admin panel (Phase 3) uses the same type names
// to show the right edit form and the "Add section" menu.
import { Hero, Marquee, CategoryBento, Stats, FeaturedProducts, FeatureList, Chatbot } from './HomeSections';
import { PageHeader, ImageText, StatCards, Timeline, MissionVision, NumberedCards, Faq } from './ContentSections';
import { ContactForm, ProductCatalog } from './FormSections';

export const SECTION_COMPONENTS = {
  hero: Hero,
  marquee: Marquee,
  categoryBento: CategoryBento,
  stats: Stats,
  featuredProducts: FeaturedProducts,
  featureList: FeatureList,
  chatbot: Chatbot,
  pageHeader: PageHeader,
  imageText: ImageText,
  statCards: StatCards,
  timeline: Timeline,
  missionVision: MissionVision,
  numberedCards: NumberedCards,
  faq: Faq,
  contactForm: ContactForm,
  productCatalog: ProductCatalog,
};
