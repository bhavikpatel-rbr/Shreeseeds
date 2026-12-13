'use client';

import { useEffect, useState } from 'react';
import { SECTION_COMPONENTS } from '../../../../components/sections/registry';
import { SECTION_SCHEMAS } from '../../../../components/sections/schemas';

/** Renders the page's sections and accepts live edits from the admin editor (same origin only). */
export default function PreviewRenderer({ sections, settings, products }) {
  const [overrides, setOverrides] = useState({});
  const [focus, setFocus] = useState(null);
  const [embedded, setEmbedded] = useState(false);

  useEffect(() => {
    if (window.parent === window) return;
    setEmbedded(true);
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || e.source !== window.parent) return;
      const m = e.data || {};
      if (m.type === 'ss:data' && typeof m.id === 'string') {
        setOverrides((o) => ({ ...o, [m.id]: m.data }));
      }
      if (m.type === 'ss:focus') {
        setFocus(m.id);
        if (m.scroll !== false) {
          document.querySelector(`[data-section-id="${CSS.escape(m.id)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: 'ss:ready' }, window.location.origin);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return sections.map((s) => {
    const Component = SECTION_COMPONENTS[s.type];
    if (!Component) return null;
    return (
      <div key={s.id} data-section-id={s.id} data-section-type={s.type} className={`pv-section ${focus === s.id ? 'is-focus' : ''}`}>
        {embedded && (
          <button
            type="button"
            className="pv-edit"
            onClick={() => window.parent.postMessage({ type: 'ss:edit', id: s.id }, window.location.origin)}
          >
            ✎ Edit {s.label || SECTION_SCHEMAS[s.type]?.label || s.type}
          </button>
        )}
        <Component
          data={overrides[s.id] ?? s.data ?? {}}
          settings={s.type === 'contactForm' ? settings : undefined}
          products={s.type === 'productCatalog' ? products : undefined}
        />
      </div>
    );
  });
}
