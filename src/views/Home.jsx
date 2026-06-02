"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 25 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', damping: 25, stiffness: 120 } 
  }
};

const wordReveal = {
  initial: { y: 90, opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1, 
    transition: { type: 'spring', damping: 18, stiffness: 90 } 
  }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const strengthCardVariants = {
  initial: { opacity: 0, y: 25 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', damping: 25, stiffness: 120 } 
  },
  hover: {
    y: -8,
    scale: 1.02,
    boxShadow: 'var(--shadow-lg)',
    transition: { type: 'spring', damping: 15, stiffness: 300 }
  }
};

export default function Home() {
  const router = useRouter();
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Namaste! Welcome to Shree Krishi AI Support. How can I help you choose the best research-backed hybrid seeds today?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const predefinedQuestions = [
    'Tell me about Shree Seeds Tech high-yield crops',
    'Which seed categories do you sell?',
    'What is your core mission and vision?',
  ];

  const handleSendMessage = (textToSend) => {
    const query = textToSend || chatInput;
    if (!query.trim()) return;

    // Add user message
    const newMessages = [...chatMessages, { sender: 'user', text: query }];
    setChatMessages(newMessages);
    setChatInput('');

    // Generate bot reply simulation
    setTimeout(() => {
      let replyText = "Thank you for inquiring! Shree Seeds Tech LLP provides 6 main categories of research seeds: Cereal crops, Pulses, Oil seeds, Fibre crops, Vegetables, and Spices. Please message us on WhatsApp (+91 84888 93723) for bulk price details.";
      
      const lowerQuery = query.toLowerCase();
      if (lowerQuery.includes('categories') || lowerQuery.includes('sell') || lowerQuery.includes('crop') || lowerQuery.includes('seed')) {
        replyText = "We offer 6 distinct seed categories: 1. Cereals (Wheat, Millets, Maize, Sorghum, Rice), 2. Pulses (Chickpeas, Moong, Urad, Pigeon Pea, Cow Pea), 3. Oil Seeds (Soybean, Groundnut, Mustard, Sesame, Castor), 4. Fibre (Cotton), 5. Vegetables (Okra, Cucumber, Gourds, Tomato), 6. Spices (Cumin, Coriander, Fenugreek).";
      } else if (lowerQuery.includes('mission') || lowerQuery.includes('vision') || lowerQuery.includes('about')) {
        replyText = "Our Mission: To revolutionise and deliver high quality, innovative and resilient seeds to farmers at an affordable price. Our Vision: We envisage a knowledgeable and prosperous farming community. Our mantra is HAR KISHAN, HAMARE SATH.";
      } else if (lowerQuery.includes('cotton') || lowerQuery.includes('high-yield') || lowerQuery.includes('yield')) {
        replyText = "Our research hybrid Cotton seeds are designed to maximize yield. They feature superb resistance to pests and perform exceptionally in varied weather zones. Sowing packages are standard laminated bags.";
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: replyText }]);
    }, 800);
  };

  const handleFeaturedCropClick = (category) => {
    router.push(`/products?category=${category}`);
  };

  const heroWords = "Maximize Yields & Farmers Profitability".split(" ");

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <img src="/hero_field.png" alt="Shree Seeds Green Fields" className="hero-bg-image" />
        
        {/* Floating Decorative Swaying Leaves */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 12, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{
            position: 'absolute',
            top: '25%',
            left: '8%',
            fontSize: '3rem',
            opacity: 0.18,
            pointerEvents: 'none',
            zIndex: 2
          }}
        >
          🌱
        </motion.div>

        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, -15, 0],
            scale: [1, 0.96, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1
          }}
          style={{
            position: 'absolute',
            bottom: '20%',
            right: '12%',
            fontSize: '3.5rem',
            opacity: 0.15,
            pointerEvents: 'none',
            zIndex: 2
          }}
        >
          🌿
        </motion.div>

        <div className="container hero-container">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
              <span className="badge" style={{ backgroundColor: 'var(--accent-glow)', color: 'var(--accent)', borderColor: 'rgba(241, 184, 20, 0.3)', margin: 0 }}>
                🌱 “ખેડૂત નો ગર્વ, ખેતર ની શાન”
              </span>
              <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.2)', margin: 0 }}>
                ✨ “Sow better , Grow higher”
              </span>
            </motion.div>
            
            {/* Masked text reveal sentence */}
            <h1 className="hero-title" style={{ fontSize: 'clamp(2.3rem, 5vw, 4.25rem)', display: 'flex', flexWrap: 'wrap', rowGap: '8px', overflow: 'hidden' }}>
              {heroWords.map((word, idx) => {
                const isAccent = word === "Farmers" || word === "Profitability";
                return (
                  <span key={idx} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '4px' }}>
                    <motion.span 
                      variants={wordReveal} 
                      style={{ 
                        display: 'inline-block', 
                        marginRight: '12px',
                        color: isAccent ? "var(--accent)" : "inherit"
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                );
              })}
            </h1>
            
            <motion.p variants={fadeInUp} className="hero-description">
              Shree seeds tech LLP is a leading provider of high quality research backed seeds designed to maximize yields and farmers profitability. Committed to innovation and sustainability, we deliver premium hybrids and trusted varieties to ensure a successful harvest, season after season.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="hero-btns">
              <button className="btn btn-accent" onClick={() => router.push('/products')}>
                <span>Explore Sowing Seeds</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
              </button>
              <button className="btn btn-secondary" style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.3)' }} onClick={() => router.push('/about')}>
                <span>Our Company Profile</span>
              </button>
            </motion.div>

            {/* Core Stats Counter */}
            <motion.div variants={fadeInUp} className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">2022</span>
                <span className="stat-label">Established</span>
              </div>
              <div className="stat-item" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '32px' }}>
                <span className="stat-number">100%</span>
                <span className="stat-label">Research Seeds</span>
              </div>
              <div className="stat-item" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '32px' }}>
                <span className="stat-number">All Gujarat</span>
                <span className="stat-label">Dealer Network</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Down Bouncing Indicator with Linear Gradient */}
        <motion.div
          className="hero-scroll-down"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          onClick={() => {
            const nextSection = document.querySelector('.hero-section').nextElementSibling;
            if (nextSection) {
              nextSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          style={{
            position: 'absolute',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span style={{ 
            fontSize: '0.72rem', 
            fontWeight: '600', 
            color: 'rgba(255, 255, 255, 0.65)', 
            textTransform: 'uppercase', 
            letterSpacing: '0.15em' 
          }}>
            Scroll Down
          </span>
          <motion.div
            animate={{
              y: [0, 8, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-light) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(241, 184, 20, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#121a15" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Mantra Banner: HAR KISHAN, HAMARE SATH */}
      <section style={{ backgroundColor: 'var(--primary-light)', padding: '24px 0', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', flexWrap: 'wrap', textAlign: 'center' }}>
          <span style={{ fontSize: '1.5rem' }}>🤝</span>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.35rem', letterSpacing: '0.05em', color: 'var(--accent)' }}>
            HAR KISHAN, HAMARE SATH.
          </span>
          <span style={{ color: '#dae7df', fontSize: '0.95rem', fontWeight: '500' }}>
            — Direct support, premium quality, and technological empowerment for every grower.
          </span>
        </div>
      </section>

      {/* Seed Category Divisions */}
      <section className="py-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="badge">Our Seed Categories</span>
            <h2 className="section-title">High Quality Research Seeds</h2>
            <p className="section-subtitle">
              Providing farmers with elite seed divisions across 6 major crop categories for optimal regional sowing.
            </p>
          </div>

          <motion.div 
            className="grid-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.05 }}
          >
            {/* Cereals */}
            <motion.div variants={strengthCardVariants} whileHover="hover" className="strength-card hover-card">
              <div className="strength-icon">🌾</div>
              <h3 style={{ fontSize: '1.25rem' }}>1. Cereal Crop Seeds</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Robust cereal seeds featuring high starch concentration and early emergence.
              </p>
              <span style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--primary-light)' }}>
                Ex: Wheat, Millets (Bajra), Maize, Sorghum, Rice
              </span>
              <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem', marginTop: '10px' }} onClick={() => handleFeaturedCropClick('cereals')}>Explore Cereals</button>
            </motion.div>

            {/* Pulses */}
            <motion.div variants={strengthCardVariants} whileHover="hover" className="strength-card hover-card">
              <div className="strength-icon">🌱</div>
              <h3 style={{ fontSize: '1.25rem' }}>2. Pulses Crop Seeds</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                High-protein legume seeds with excellent atmospheric nitrogen fixation characteristics.
              </p>
              <span style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--primary-light)' }}>
                Ex: Chickpeas (Chana), Moong, Urad, Pigeon Pea, Cow Pea
              </span>
              <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem', marginTop: '10px' }} onClick={() => handleFeaturedCropClick('pulses')}>Explore Pulses</button>
            </motion.div>

            {/* Oil Seeds */}
            <motion.div variants={strengthCardVariants} whileHover="hover" className="strength-card hover-card">
              <div className="strength-icon">Sunflower🌻</div>
              <h3 style={{ fontSize: '1.25rem' }}>3. Oil Seeds Crop</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Top quality seeds engineered for higher oil extraction yield and multiple branching.
              </p>
              <span style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--primary-light)' }}>
                Ex: Soybean, Groundnut, Mustard, Sesame, Castor
              </span>
              <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem', marginTop: '10px' }} onClick={() => handleFeaturedCropClick('oil')}>Explore Oil Seeds</button>
            </motion.div>

            {/* Fibre */}
            <motion.div variants={strengthCardVariants} whileHover="hover" className="strength-card hover-card">
              <div className="strength-icon">☁️</div>
              <h3 style={{ fontSize: '1.25rem' }}>4. Fibre Crop Seeds</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Premium hybrid seeds delivering sturdy fiber strength and high staple weight.
              </p>
              <span style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--primary-light)' }}>
                Ex: Hybrid Cotton (Kapash)
              </span>
              <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem', marginTop: '10px' }} onClick={() => handleFeaturedCropClick('fibre')}>Explore Fibre</button>
            </motion.div>

            {/* Vegetables */}
            <motion.div variants={strengthCardVariants} whileHover="hover" className="strength-card hover-card">
              <div className="strength-icon">🥦</div>
              <h3 style={{ fontSize: '1.25rem' }}>5. Vegetable Crop Seeds</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                High germination horticultural seeds engineered for fresh color, flavor, and transport firmness.
              </p>
              <span style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--primary-light)' }}>
                Ex: Okra, Cucumber, Gourds, Carrot, Radish, Onion, Tomato
              </span>
              <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem', marginTop: '10px' }} onClick={() => handleFeaturedCropClick('vegetables')}>Explore Vegetables</button>
            </motion.div>

            {/* Spices */}
            <motion.div variants={strengthCardVariants} whileHover="hover" className="strength-card hover-card">
              <div className="strength-icon">🌶️</div>
              <h3 style={{ fontSize: '1.25rem' }}>6. Spices Crop Seeds</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Aromatic cultivars boasting high volatile essential oil metrics and wilt immunity.
              </p>
              <span style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--primary-light)' }}>
                Ex: Cumin (Jeera), Coriander (Dhana), Fenugreek (Methi)
              </span>
              <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem', marginTop: '10px' }} onClick={() => handleFeaturedCropClick('spices')}>Explore Spices</button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Varieties Slider */}
      <section className="py-half" style={{ backgroundColor: 'var(--bg-secondary)', overflow: 'hidden' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span className="badge">Featured Selection</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: 0 }}>Top Selling Hybrids</h2>
            </div>
            <button className="btn btn-secondary" onClick={() => router.push('/products')}>
              <span>View Product Catalog</span>
            </button>
          </div>

          <motion.div 
            className="featured-crops-container"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.05 }}
          >
            {/* Cotton Card */}
            <motion.div variants={fadeInUp} whileHover={{ y: -6, scale: 1.01 }} className="featured-crop-card hover-card">
              <img src="/cotton_crop.png" alt="Hybrid Cotton" className="featured-crop-img" />
              <div className="featured-crop-content">
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-light)', fontWeight: 700, textTransform: 'uppercase' }}>Fibre Crop</span>
                <h3 style={{ fontSize: '1.15rem' }}>Premium Hybrid Cotton</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', flexGrow: 1 }}>
                  Excellent sucking pest tolerance, bold boll retention, and robust yield performance.
                </p>
                <button className="btn btn-secondary" style={{ width: '100%', padding: '10px' }} onClick={() => handleFeaturedCropClick('fibre')}>Explore Cotton</button>
              </div>
            </motion.div>

            {/* Castor Card */}
            <motion.div variants={fadeInUp} whileHover={{ y: -6, scale: 1.01 }} className="featured-crop-card hover-card">
              <img src="/castor_crop.png" alt="Hybrid Castor" className="featured-crop-img" />
              <div className="featured-crop-content">
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-light)', fontWeight: 700, textTransform: 'uppercase' }}>Oil Seeds</span>
                <h3 style={{ fontSize: '1.15rem' }}>Super Hybrid Castor</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', flexGrow: 1 }}>
                  Lush branching spikes with high oil concentration (48%+). Optimized for Gujarat clay-loam soils.
                </p>
                <button className="btn btn-secondary" style={{ width: '100%', padding: '10px' }} onClick={() => handleFeaturedCropClick('oil')}>Explore Castor</button>
              </div>
            </motion.div>

            {/* Spices Card */}
            <motion.div variants={fadeInUp} whileHover={{ y: -6, scale: 1.01 }} className="featured-crop-card hover-card">
              <img src="/cumin_crop.png" alt="Hybrid Cumin" className="featured-crop-img" />
              <div className="featured-crop-content">
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-light)', fontWeight: 700, textTransform: 'uppercase' }}>Spices</span>
                <h3 style={{ fontSize: '1.15rem' }}>Gold Cumin (Jeera)</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', flexGrow: 1 }}>
                  Outstanding seed aroma weight, high resistance against fusarium wilt, and rapid early growth cycles.
                </p>
                <button className="btn btn-secondary" style={{ width: '100%', padding: '10px' }} onClick={() => handleFeaturedCropClick('spices')}>Explore Cumin</button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Agronomist chatbot */}
      <section className="py-section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="badge">Farmer Support System</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Talk to Krishi AI assistant</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '24px', lineHeight: 1.6 }}>
              Get instant crop recommendations from our virtual agronomist. Learn more about regional sowing windows, spacing layouts, and package availabilities of Shree Seeds.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {predefinedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 18px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-main)',
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-glow)'; e.currentTarget.style.borderColor = 'var(--primary-light)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-card)'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}
                >
                  💡 {q}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="ai-chatbot-widget">
              <div className="ai-chatbot-header">
                <div className="ai-chatbot-avatar">🌱</div>
                <div className="ai-chatbot-status">
                  <span className="name">Krishi AI Assistant</span>
                  <span className="status-dot">Online (Shree Seeds Tech)</span>
                </div>
              </div>
              
              <div className="ai-chatbot-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {chatMessages.map((msg, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ scale: 0.92, opacity: 0, y: 12 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: 'spring', damping: 18, stiffness: 160 }}
                    className={`chat-bubble ${msg.sender === 'bot' ? 'chat-bubble-bot' : 'chat-bubble-user'}`}
                  >
                    {msg.text}
                  </motion.div>
                ))}
              </div>

              <div className="ai-chatbot-footer">
                <input
                  type="text"
                  placeholder="Ask about cumin, cotton, mustard seeds..."
                  className="chatbot-input"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                />
                <button className="chatbot-send-btn" onClick={() => handleSendMessage()} aria-label="Send message to Krishi AI">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct WhatsApp Call to Action Banner */}
      <section className="py-half" style={{ backgroundColor: 'var(--primary-dark)', color: '#ffffff', overflow: 'hidden' }}>
        <motion.div 
          className="container" 
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ type: 'spring', damping: 25, stiffness: 100 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}
        >
          <h2 style={{ color: '#ffffff', fontSize: '2rem', letterSpacing: '-0.02em' }}>Book Bulk Seeds Directly from Palanpur/Junagadh Office</h2>
          <p style={{ maxWidth: '700px', opacity: 0.85, fontSize: '1.05rem' }}>
            Connect with our sales office on WhatsApp at **+91 84888 93723** to register bulk bookings, coordinate regional logistics cargo, or check seed availability.
          </p>
          <a href="https://wa.me/918488893723?text=Namaste%20Shree%20Seeds%20Tech,%20I%20am%20interested%20in%20inquiring%20about%20your%20hybrid%20seeds%20price%20list." target="_blank" className="btn btn-accent" style={{ display: 'inline-flex', gap: '10px', fontSize: '1.05rem', padding: '16px 36px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            <span>Message WhatsApp (+91 84888 93723)</span>
          </a>
        </motion.div>
      </section>
    </div>
  );
}
