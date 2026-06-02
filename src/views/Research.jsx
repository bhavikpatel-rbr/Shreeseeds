"use client";

import React from 'react';
import { motion } from 'framer-motion';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 25 },
  whileInView: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', damping: 25, stiffness: 120 } 
  }
};

const staggerContainer = {
  whileInView: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

export default function Research() {
  const steps = [
    {
      num: '1',
      title: 'Genetic Parent Strain Selection',
      desc: 'Our breeders handpick elite parent strains from diverse Indian microclimates to combine robust genetic traits: disease tolerance, high boll size, and vigorous deep rooting.'
    },
    {
      num: '2',
      title: 'Biotech Viability Assays',
      desc: 'Inside our sterile testing labs, seeds undergo strict physiological assays. We measure enzyme activity and speed of root emergence to ensure high vigor, not just basic germination.'
    },
    {
      num: '3',
      title: 'Simulated Stress Trials',
      desc: 'Before any batch is cleared for commercial scaling, sample seeds are grown in climate chambers that mimic harsh droughts, water-logging, and intense temperatures to verify durability.'
    },
    {
      num: '4',
      title: 'Protective Smart Packaging',
      desc: 'Approved hybrid seeds are sealed in multi-layer laminated moisture-barrier bags with special inner lining. This preserves high embryo vigor during storage and local transport.'
    }
  ];

  return (
    <div className="py-half">
      {/* Research Hero Section */}
      <section className="container" style={{ marginBottom: '60px', overflow: 'hidden' }}>
        <motion.div 
          className="glass-panel" 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ type: 'spring', damping: 25, stiffness: 100 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', overflow: 'hidden', padding: '0', alignItems: 'center' }}
        >
          {/* Text Content */}
          <div style={{ padding: '40px 48px' }}>
            <span className="badge">R&D Lab Technology</span>
            <h2 style={{ fontSize: '2rem', marginBottom: '16px', letterSpacing: '-0.02em', color: 'var(--primary-light)' }}>Where Science Meets Crop Abundance</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '24px' }}>
              At Shree Seeds Tech, we believe that farmer prosperity begins in the laboratory. Our dedicated R&D wing coordinates with top agricultural institutions in India to breed seed varieties designed to meet modern farming challenges.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--accent)', fontSize: '1.25rem' }}>✓</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>IS/ISO Quality Standard</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--accent)', fontSize: '1.25rem' }}>✓</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>100% Non-GMO Hybrids</span>
              </div>
            </div>
          </div>
          {/* Image */}
          <div style={{ height: '100%', minHeight: '350px', position: 'relative' }}>
            <img 
              src="/lab_research.png" 
              alt="Shree Seeds Biotech Research Lab" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
            />
          </div>
        </motion.div>
      </section>

      {/* R&D Core Pillars */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="badge">Scientific Pillars</span>
          <h2 className="section-title">Our Quality Assurance Standards</h2>
          <p className="section-subtitle">Our lab processes focus on four fundamental criteria to assure superior harvest returns.</p>
        </div>

        <motion.div 
          className="grid-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.05 }}
        >
          {/* Pillar 1 */}
          <motion.div variants={fadeInUp} whileHover={{ y: -6, scale: 1.01 }} className="strength-card hover-card" style={{ padding: '24px' }}>
            <div className="strength-icon" style={{ width: '44px', height: '44px', borderRadius: '8px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>98%</span>
            </div>
            <h3 style={{ fontSize: '1.15rem' }}>Genetic Purity</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5' }}>
              Checked using advanced chemical leaf profiling to eliminate variation in crop maturity or growth heights.
            </p>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div variants={fadeInUp} whileHover={{ y: -6, scale: 1.01 }} className="strength-card hover-card" style={{ padding: '24px' }}>
            <div className="strength-icon" style={{ width: '44px', height: '44px', borderRadius: '8px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>90%</span>
            </div>
            <h3 style={{ fontSize: '1.15rem' }}>Germination Power</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5' }}>
              Verifiably superior sprout count under soil-bed conditions, giving rapid, uniform field coverage.
            </p>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div variants={fadeInUp} whileHover={{ y: -6, scale: 1.01 }} className="strength-card hover-card" style={{ padding: '24px' }}>
            <div className="strength-icon" style={{ width: '44px', height: '44px', borderRadius: '8px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>100%</span>
            </div>
            <h3 style={{ fontSize: '1.15rem' }}>Fungus Resistance</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5' }}>
              Pre-treated with eco-friendly protective seed dressings to repel root rot and damping-off during early sprout weeks.
            </p>
          </motion.div>

          {/* Pillar 4 */}
          <motion.div variants={fadeInUp} whileHover={{ y: -6, scale: 1.01 }} className="strength-card hover-card" style={{ padding: '24px' }}>
            <div className="strength-icon" style={{ width: '44px', height: '44px', borderRadius: '8px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>&lt;8%</span>
            </div>
            <h3 style={{ fontSize: '1.15rem' }}>Moisture Control</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5' }}>
              Calibrated moisture content levels to avoid metabolic drop-off, ensuring seeds remain alive for long periods.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* R&D 4-Step Process Timeline */}
      <section className="container" style={{ backgroundColor: 'var(--bg-secondary)', padding: '60px 24px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="badge" style={{ backgroundColor: 'var(--primary-glow)' }}>The Shree Journey</span>
          <h2 className="section-title">Seed Quality Inspection Steps</h2>
          <p className="section-subtitle">How we transform genetic research into farmer success, step by step.</p>
        </div>

        {/* Timeline Layout with scroll reveals */}
        <motion.div 
          className="rd-timeline"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.05 }}
        >
          {steps.map((step, idx) => (
            <motion.div 
              key={idx} 
              variants={fadeInUp}
              className="rd-timeline-item"
            >
              <div className="rd-timeline-badge">{step.num}</div>
              <div className="rd-timeline-panel hover-card">
                <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-light)', marginBottom: '8px' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
