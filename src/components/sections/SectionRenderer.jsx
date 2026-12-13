import { SECTION_COMPONENTS } from './registry';

const NEEDS_SETTINGS = new Set(['contactForm']);

/** Renders a page's sections in order. Unknown types are skipped (and logged). */
export default function SectionRenderer({ sections, settings, products }) {
  return sections.map((section) => {
    const Component = SECTION_COMPONENTS[section.type];
    if (!Component) {
      console.warn(`[sections] unknown section type "${section.type}" (id ${section.id})`);
      return null;
    }
    return (
      <div key={section.id} data-section-id={section.id} data-section-type={section.type}>
        {/* Only send what a section needs to the browser. */}
        <Component
          data={section.data || {}}
          settings={NEEDS_SETTINGS.has(section.type) ? settings : undefined}
          products={section.type === 'productCatalog' ? products : undefined}
        />
      </div>
    );
  });
}
