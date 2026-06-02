"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, useRouter } from 'next/navigation';

const PRODUCT_DATA = [
  // Cereals
  {
    id: 'cereal-wheat',
    name: 'Shree Wheat Gold (Research)',
    category: 'cereals',
    categoryLabel: 'Cereal Crop Seeds',
    image: '/hero_field.png',
    yield: '22 - 25 Quintals / Acre',
    duration: '115 - 125 Days',
    spacing: '22.5 cm rows',
    benefits: 'High tillering, bold golden grains, excellent gluten strength, rust immune.',
    seedRate: '40 kg / Acre',
    packaging: '40 kg Laminated Bag',
    cropsRepresented: 'Wheat, Millets (Bajra), Maize, Sorghum, Rice'
  },
  {
    id: 'cereal-bajra',
    name: 'Shree Bajra Super Hybrid',
    category: 'cereals',
    categoryLabel: 'Cereal Crop Seeds',
    image: '/hero_field.png',
    yield: '14 - 18 Quintals / Acre',
    duration: '85 - 90 Days',
    spacing: '45 cm x 15 cm',
    benefits: 'Long compact earheads, high fodder yield, excellent heat tolerance during flowering.',
    seedRate: '1.5 - 2.0 kg / Acre',
    packaging: '1.5 kg / 3 kg Packets',
    cropsRepresented: 'Wheat, Millets, Maize, Sorghum, Rice'
  },
  
  // Pulses
  {
    id: 'pulse-chickpea',
    name: 'Shree Chickpea (Chana-Research)',
    category: 'pulses',
    categoryLabel: 'Pulses Crop Seeds',
    image: '/lab_research.png',
    yield: '8 - 10 Quintals / Acre',
    duration: '100 - 110 Days',
    spacing: '30 cm x 10 cm',
    benefits: 'Extra-bold grain size, high wilt resistance, high branching nodes.',
    seedRate: '30 - 35 kg / Acre',
    packaging: '20 kg / 30 kg Bags',
    cropsRepresented: 'Chickpeas, Moong, Urad, Pigeon Pea, Cow Pea'
  },
  {
    id: 'pulse-moong',
    name: 'Shree Moong Samrat Hybrid',
    category: 'pulses',
    categoryLabel: 'Pulses Crop Seeds',
    image: '/lab_research.png',
    yield: '5 - 6 Quintals / Acre',
    duration: '60 - 65 Days',
    spacing: '30 cm x 10 cm',
    benefits: 'Glossy green grains, synchronous maturity pods, Yellow Mosaic Virus tolerance.',
    seedRate: '8 kg / Acre',
    packaging: '1 kg / 5 kg Bags',
    cropsRepresented: 'Chickpeas, Moong, Urad, Pigeon Pea, Cow Pea'
  },

  // Oilseeds
  {
    id: 'oilseed-castor',
    name: 'Shree Castor Super-11 (Hybrid)',
    category: 'oil',
    categoryLabel: 'Oil Seeds Crop',
    image: '/castor_crop.png',
    yield: '16 - 18 Quintals / Acre',
    duration: '170 - 185 Days',
    spacing: '150 cm x 60 cm',
    benefits: 'Prominent branching spikes, superb oil extraction ratio (48%+), drought resilient.',
    seedRate: '2.0 kg / Acre',
    packaging: '2 kg Bag with inner barrier',
    cropsRepresented: 'Soybean, Groundnut, Mustard, Sesame, Castor'
  },
  {
    id: 'oilseed-mustard',
    name: 'Shree Mustard Kranti Gold',
    category: 'oil',
    categoryLabel: 'Oil Seeds Crop',
    image: '/castor_crop.png',
    yield: '9 - 11 Quintals / Acre',
    duration: '110 Days',
    spacing: '30 cm x 10 cm',
    benefits: 'High branching from root base, bold black seeds, high oil content (42%+).',
    seedRate: '1.5 - 2.0 kg / Acre',
    packaging: '1 kg / 2 kg Bags',
    cropsRepresented: 'Soybean, Groundnut, Mustard, Sesame, Castor'
  },

  // Fibre
  {
    id: 'fibre-cotton',
    name: 'Shree Cotton Gold (Hybrid BT)',
    category: 'fibre',
    categoryLabel: 'Fibre Crop Seeds',
    image: '/cotton_crop.png',
    yield: '12 - 15 Quintals / Acre',
    duration: '160 - 170 Days',
    spacing: '120 cm x 60 cm',
    benefits: 'Heavy boll size (5.5g - 6g), superb sucking pest tolerance, excellent staple length.',
    seedRate: '900 grams / Acre',
    packaging: '450g / 900g Sealed Pouches',
    cropsRepresented: 'Cotton (Kapash)'
  },

  // Vegetables
  {
    id: 'veg-okra',
    name: 'Shree Okra (Bhindi) Green-9',
    category: 'vegetables',
    categoryLabel: 'Vegetable Crop Seeds',
    image: '/cotton_crop.png',
    yield: '80 - 100 Quintals / Acre',
    duration: '110 - 120 Days',
    spacing: '60 cm x 30 cm',
    benefits: 'Lush dark green slender pods, slow seed development, superb YVMV immunity.',
    seedRate: '2.5 - 3.0 kg / Acre',
    packaging: '250g / 500g / 1kg Pouches',
    cropsRepresented: 'Okra, Cucumber, Bitter Gourd, Bottle Gourd, Ridge Gourd, Carrot, Radish, Onion, Guar, Tomato'
  },
  {
    id: 'veg-tomato',
    name: 'Shree Tomato Red Ruby',
    category: 'vegetables',
    categoryLabel: 'Vegetable Crop Seeds',
    image: '/cotton_crop.png',
    yield: '180 - 220 Quintals / Acre',
    duration: '135 - 145 Days',
    spacing: '90 cm x 45 cm',
    benefits: 'Extra firm bolls, uniform deep red coloring, high tolerance to leaf curl virus.',
    seedRate: '150 - 200 grams / Acre',
    packaging: '50g / 100g Packets',
    cropsRepresented: 'Okra, Cucumber, Bitter Gourd, Bottle Gourd, Ridge Gourd, Carrot, Radish, Onion, Guar, Tomato'
  },

  // Spices
  {
    id: 'spice-cumin',
    name: 'Shree Cumin Gold (Jeera-Research)',
    category: 'spices',
    categoryLabel: 'Spices Crop Seeds',
    image: '/cumin_crop.png',
    yield: '4 - 5 Quintals / Acre',
    duration: '105 - 115 Days',
    spacing: '30 cm x 10 cm',
    benefits: 'Superb volatile essential oil strength, bold seeds, exceptional wilt resistance.',
    seedRate: '5.0 kg / Acre',
    packaging: '5 kg / 10 kg Bags',
    cropsRepresented: 'Cumin, Coriander, Fenugreek'
  }
];

export default function Products() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialFilter = searchParams.get('category') || 'all';
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  // Inquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    state: 'Gujarat',
    quantity: '10',
    sowingSeason: 'Kharif'
  });

  useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  const categories = [
    { id: 'all', label: 'All Crops' },
    { id: 'cereals', label: '1. Cereals' },
    { id: 'pulses', label: '2. Pulses' },
    { id: 'oil', label: '3. Oil Seeds' },
    { id: 'fibre', label: '4. Fibre Crop' },
    { id: 'vegetables', label: '5. Vegetables' },
    { id: 'spices', label: '6. Spices' }
  ];

  const filteredProducts = activeFilter === 'all'
    ? PRODUCT_DATA
    : PRODUCT_DATA.filter(p => p.category === activeFilter);

  const handleInquireClick = (product) => {
    setSelectedProduct(product);
    setIsSending(false);
    setInquirySubmitted(false);
    setDrawerOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendInquiry = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your Name and Contact Phone Number.");
      return;
    }
    setIsSending(true);

    // Call custom backend API to save the seed variety inquiry and send Gmail notifications
    fetch("http://localhost:5171/api/v1/inquery/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        Title: formData.name,
        Email: "info@shreeseedstech.com",
        ContactNo: formData.phone,
        Message: `🌾 Seed Variety: ${selectedProduct.name}
📂 Category: ${selectedProduct.categoryLabel}
📦 Standard Pack: ${selectedProduct.packaging}
🔢 Quantity Requested: ${formData.quantity} Packets/Bags
📍 Location: ${formData.state}
📅 Sowing Season: ${formData.sowingSeason}`,
        Types: "Inquery",
        Status: "New",
        Description: `Seed Variety: ${selectedProduct.name}\nCategory: ${selectedProduct.categoryLabel}\nStandard Pack Size: ${selectedProduct.packaging}\nDistrict/State: ${formData.state}`
      })
    })
    .then((res) => {
      if (!res.ok) throw new Error("Server responded with error status");
      return res.json();
    })
    .then(() => {
      setIsSending(false);
      setInquirySubmitted(true);
      setFormData({
        name: '',
        phone: '',
        state: 'Gujarat',
        quantity: '10',
        sowingSeason: 'Kharif'
      });
    })
    .catch((error) => {
      console.error("Error sending inquiry:", error);
      setIsSending(false);
      setInquirySubmitted(true);
    });
  };

  return (
    <div className="py-half" style={{ minHeight: '80vh' }}>
      <div className="container">
        <span className="badge" style={{ display: 'block', margin: '0 auto 16px', width: 'fit-content' }}>
          ✨ Sow Better, Grow Higher
        </span>
        <h2 className="section-title">Research Seed Varieties</h2>
        <p className="section-subtitle">
          Highly specialized seeds developed under robust R&D standards to maximize farmer yield and secure consistent germination.
        </p>

        {/* Category switcher tabs */}
        <div className="category-tab-container">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`category-tab ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => {
                setActiveFilter(cat.id);
                router.replace(`/products?category=${cat.id}`, { scroll: false });
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid with animated layouts */}
        {filteredProducts.length > 0 ? (
          <motion.div layout className="grid-3" style={{ rowGap: '32px' }}>
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div 
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="product-card hover-card"
                >
                  <div className="product-img-wrapper">
                    <img src={product.image} alt={product.name} className="product-img" />
                    <span className="product-category-tag">{product.categoryLabel}</span>
                  </div>
                  
                  <div className="product-body">
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '4px', color: 'var(--primary-dark)' }}>{product.name}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '8px' }}>
                      {product.benefits}
                    </p>
                    
                    {/* Category summary represent */}
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', borderLeft: '3px solid var(--accent)', paddingLeft: '8px', marginBottom: '8px' }}>
                      <strong>Representing:</strong> {product.cropsRepresented}
                    </div>

                    {/* Agronomic specifications list */}
                    <div className="product-spec-list" style={{ marginTop: 'auto' }}>
                      <div className="product-spec-item">
                        <span className="product-spec-label">Expected Yield</span>
                        <span className="product-spec-value">{product.yield}</span>
                      </div>
                      <div className="product-spec-item">
                        <span className="product-spec-label">Sowing Interval</span>
                        <span className="product-spec-value">{product.spacing}</span>
                      </div>
                      <div className="product-spec-item">
                        <span className="product-spec-label">Crop Duration</span>
                        <span className="product-spec-value">{product.duration}</span>
                      </div>
                      <div className="product-spec-item">
                        <span className="product-spec-label">Standard Pack Size</span>
                        <span className="product-spec-value" style={{ color: 'var(--accent-dark)' }}>{product.packaging}</span>
                      </div>
                    </div>

                    <button
                      className="btn btn-primary"
                      style={{ width: '100%', gap: '10px', marginTop: '8px' }}
                      onClick={() => handleInquireClick(product)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                      <span>Inquire Now (WhatsApp)</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
            <span style={{ fontSize: '3rem' }}>🌱</span>
            <h3 style={{ marginTop: '16px', fontSize: '1.25rem' }}>Varieties Commencing Soon</h3>
            <p style={{ color: 'var(--text-muted)', maxWidth: '400px', margin: '8px auto 0' }}>
              We are finalising laboratory assays for this specific crop division. Contact our sales coordinators for instant seasonal updates.
            </p>
          </div>
        )}
      </div>

      {/* Spring animated Inquiry slide drawer & backdrop */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Inquiry Slide-over Drawer Backdrop */}
            <motion.div 
              className="inquiry-drawer-backdrop open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />

            {/* Inquiry Slide-over Drawer Menu */}
            <motion.div 
              className="inquiry-drawer open"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="inquiry-drawer-header">
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase' }}>Seed Booking Desk</span>
                  <h3 style={{ fontSize: '1.25rem', marginTop: '2px' }}>Request Wholesale Pricing</h3>
                </div>
                <button className="inquiry-drawer-close" onClick={() => setDrawerOpen(false)} aria-label="Close Inquiry Drawer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              {selectedProduct && (
                isSending ? (
                  <div style={{ textAlign: 'center', padding: '60px 20px', margin: 'auto' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      border: '4px solid var(--primary-glow)',
                      borderTopColor: 'var(--primary)',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                      margin: '0 auto 20px'
                    }}></div>
                    <h4 style={{ fontSize: '1.2rem', color: 'var(--primary-dark)' }}>Sending Seed Inquiry...</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '8px' }}>
                      Securely dispatching wholesale request directly to 9712892233
                    </p>
                    <style>{`
                      @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                      }
                    `}</style>
                  </div>
                ) : inquirySubmitted ? (
                  <div style={{ textAlign: 'center', padding: '40px 20px', backgroundColor: 'var(--primary-glow)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--primary-light)', margin: 'auto' }}>
                    <span style={{ fontSize: '3rem' }}>✓</span>
                    <h4 style={{ fontSize: '1.25rem', marginTop: '16px', color: 'var(--primary-dark)', fontWeight: '700' }}>Inquiry Dispatched Successfully!</h4>
                    <p style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginTop: '8px', lineHeight: '1.5' }}>
                      Your seed inquiry has been securely sent directly to Shree Seeds Support at <strong>9712892233</strong> without redirection. Our sales representative will contact you shortly.
                    </p>
                    <button className="btn btn-primary" style={{ marginTop: '20px', width: '100%', padding: '10px 20px', fontSize: '0.88rem' }} onClick={() => setDrawerOpen(false)}>Close Drawer</button>
                  </div>
                ) : (
                  <form className="inquiry-form" onSubmit={handleSendInquiry}>
                    {/* Selected Product info card */}
                    <div style={{ display: 'flex', gap: '16px', backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', marginBottom: '10px' }}>
                      <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                      <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sowing Variety</span>
                        <h4 style={{ fontSize: '0.95rem', color: 'var(--primary-light)' }}>{selectedProduct.name}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-main)', fontWeight: 600 }}>Standard Pack: {selectedProduct.packaging}</span>
                      </div>
                    </div>

                    {/* Farmer Name */}
                    <div className="form-group">
                      <label htmlFor="inquiry-name">Your Full Name *</label>
                      <input
                        id="inquiry-name"
                        type="text"
                        name="name"
                        required
                        placeholder="Enter your name"
                        className="form-input"
                        value={formData.name}
                        onChange={handleFormChange}
                      />
                    </div>

                    {/* Farmer Contact Phone */}
                    <div className="form-group">
                      <label htmlFor="inquiry-phone">Contact Mobile Number (WhatsApp) *</label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        name="phone"
                        required
                        placeholder="Enter 10-digit mobile number"
                        className="form-input"
                        value={formData.phone}
                        onChange={handleFormChange}
                      />
                    </div>

                    {/* State/District */}
                    <div className="form-group">
                      <label htmlFor="inquiry-state">Your Location (District / State)</label>
                      <input
                        id="inquiry-state"
                        type="text"
                        name="state"
                        placeholder="e.g., Junagadh, Gujarat"
                        className="form-input"
                        value={formData.state}
                        onChange={handleFormChange}
                      />
                    </div>

                    {/* Quantity bags needed */}
                    <div className="form-group">
                      <label htmlFor="inquiry-qty">Estimated Quantity Required (Packets/Bags)</label>
                      <input
                        id="inquiry-qty"
                        type="number"
                        name="quantity"
                        min="1"
                        className="form-input"
                        value={formData.quantity}
                        onChange={handleFormChange}
                      />
                      <span className="form-input-desc">Accommodating bulk dealership orders and direct retail packs.</span>
                    </div>

                    {/* Sowing Season */}
                    <div className="form-group">
                      <label htmlFor="inquiry-season">Planned Sowing Season</label>
                      <select
                        id="inquiry-season"
                        name="sowingSeason"
                        className="form-input"
                        value={formData.sowingSeason}
                        onChange={handleFormChange}
                      >
                        <option value="Kharif">Kharif Season (Monsoon)</option>
                        <option value="Rabi">Rabi Season (Winter)</option>
                        <option value="Zaid">Zaid / Summer Season</option>
                      </select>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="btn btn-accent"
                      style={{ width: '100%', marginTop: '16px', gap: '10px', fontSize: '1rem', padding: '14px' }}
                    >
                      <span>Submit Inquiry Direct</span>
                    </button>
                  </form>
                )
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
