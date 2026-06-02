import React, { Suspense } from 'react';
import Products from '../../views/Products';

export const metadata = {
  title: 'High-Yield Hybrid & Research Seeds Catalog | Shree Seeds Tech',
  description: 'Explore our specialized high-yield seeds including hybrid Cotton, Castor, Cumin, Spices, Oilseeds, Pulses, and Vegetables developed under robust R&D standards.',
};

export default function Page() {
  return (
    <Suspense fallback={<div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-light)', fontFamily: 'var(--font-heading)' }}>🌱 Loading Seed Catalog...</div>}>
      <Products />
    </Suspense>
  );
}
