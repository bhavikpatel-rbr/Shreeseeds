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

const slideInLeft = {
  initial: { opacity: 0, x: -40 },
  whileInView: { 
    opacity: 1, 
    x: 0, 
    transition: { type: 'spring', damping: 25, stiffness: 100 } 
  }
};

const slideInRight = {
  initial: { opacity: 0, x: 40 },
  whileInView: { 
    opacity: 1, 
    x: 0, 
    transition: { type: 'spring', damping: 25, stiffness: 100 } 
  }
};

const staggerContainer = {
  whileInView: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

export default function About() {
  const values = [
    {
      title: 'Farmer-First Profitability',
      desc: 'Our success is closely integrated with the profitability of the farmers planting our research seeds. We calibrate margins to provide global quality at highly affordable local pricing.'
    },
    {
      title: 'Resilient Hybrid Breeding',
      desc: 'We focus on seeds that resist regional crop diseases, drought periods, and climatic swings, securing harvests season after season.'
    },
    {
      title: 'Unyielding Testing Vigor',
      desc: 'We never bypass quality parameters. Every bag carries certified germination vigor matching global standards, verified inside our climate chambers.'
    }
  ];

  return (
    <div className="py-half">
      {/* About Story Section */}
      <section className="container" style={{ marginBottom: '80px', overflow: 'hidden' }}>
        <div className="grid-2" style={{ gap: '60px' }}>
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ type: 'spring', damping: 25, stiffness: 100 }}
          >
            <span className="badge">Established 2022</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>Cultivating A Stronger Future For Indian Agriculture</h2>
            
            <div style={{ marginBottom: '20px' }}>
              <p style={{ color: 'var(--primary-light)', fontWeight: '800', fontSize: '1.25rem', fontFamily: 'var(--font-heading)', fontStyle: 'italic', marginBottom: '4px' }}>
                “ખેડૂત નો ગર્વ, ખેતર ની શાન”
              </p>
              <p style={{ color: 'var(--text-main)', fontWeight: '600', fontSize: '1rem' }}>
                “Sow better , Grow higher”
              </p>
            </div>

            <p style={{ color: 'var(--text-main)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '16px', fontWeight: '500' }}>
              Shree Seeds Tech LLP is a leading provider of high quality research backed seeds designed to maximize yields and farmers profitability.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '16px' }}>
              Established in 2022, we breed and select high-performance varieties that excel in diverse microclimates. By investing heavily in robust local breeding trials, we create seeds that are resilient to weather fluctuations and deliver superior crop staples.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              From our registered headquarters in Junagadh, Gujarat, we have expanded our dealership network statewide. Our technical agronomists coordinate directly with farmers to share expertise, guide sowing layouts, and ensure successful seasonal outcomes.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 25 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ type: 'spring', damping: 22, stiffness: 100 }}
            style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <div 
              style={{
                position: 'absolute',
                top: '10%',
                left: '5%',
                width: '90%',
                height: '90%',
                backgroundColor: 'var(--primary-glow)',
                borderRadius: 'var(--radius-lg)',
                zIndex: -1
              }}
            ></div>
            <img 
              src="/hero_field.png" 
              alt="Shree Seeds Harvesting Fields" 
              style={{
                width: '90%',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-md)',
                objectFit: 'cover',
                height: '420px'
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', marginBottom: '80px', overflow: 'hidden' }}>
        <div className="container grid-2" style={{ gap: '40px', alignItems: 'stretch' }}>
          {/* Mission */}
          <motion.div 
            className="glass-panel" 
            variants={slideInLeft}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.05 }}
            style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '2rem' }}>🎯</span>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--primary-light)', margin: 0 }}>Our Mission</h3>
            </div>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.5' }}>
              <li>To Revolutionise and Deliver high quality, Innovative and resilient seeds to farmers.</li>
              <li>Aimed at enhancing Agricultural Productivity, Sustainability and food Security.</li>
              <li>To consistently Upgrade the technological aspects of the farming community.</li>
              <li>To make available high quality seeds at right time and at affordable price to the farmers.</li>
            </ul>
          </motion.div>

          {/* Vision */}
          <motion.div 
            className="glass-panel" 
            variants={slideInRight}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.05 }}
            style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '2rem' }}>👁️‍🗨️</span>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--primary-light)', margin: 0 }}>Our Vision</h3>
            </div>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.5' }}>
              <li>We envisage a knowledgeable and prosperous farming community, where we act as a major contributor by sharing quality seeds.</li>
              <li>A Dedicated approach to always deliver quality & Service of global standards.</li>
              <li>Acquire and apply latest technologies to enhance crop productivity and give direct services to farmer.</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Core values */}
      <section className="container" style={{ marginBottom: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="badge">Mantra: HAR KISHAN, HAMARE SATH</span>
          <h2 className="section-title">The Principles We Grow By</h2>
          <p className="section-subtitle">Combining cutting-edge agricultural biology with local customer service standards.</p>
        </div>

        <motion.div 
          className="grid-3"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.05 }}
        >
          {values.map((v, idx) => (
            <motion.div 
              key={idx} 
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.01 }}
              className="strength-card hover-card" 
              style={{ padding: '32px' }}
            >
              <div 
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: 'var(--radius-full)', 
                  backgroundColor: 'var(--accent-glow)', 
                  color: 'var(--accent-dark)', 
                  fontWeight: '700', 
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}
              >
                0{idx + 1}
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{v.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
