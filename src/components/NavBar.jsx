"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const shreeLogo = '/logoshreeseed.png';

export default function NavBar({ theme, toggleTheme }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', path: '/', label: 'Home' },
    { id: 'products', path: '/products', label: 'Our Seeds' },
    { id: 'research', path: '/research', label: 'R&D & Quality' },
    { id: 'about', path: '/about', label: 'About Us' },
    { id: 'contact', path: '/contact', label: 'Contact Us' }
  ];

  const getIsActive = (itemPath) => {
    if (itemPath === '/') return pathname === '/';
    return pathname.startsWith(itemPath);
  };

  return (
    <>
      <header className="navbar-header">
        <div className="container navbar-container">
          {/* Logo */}
          <Link href="/" className="nav-logo" style={{ display: 'flex', alignItems: 'center' }}>
            <img src={shreeLogo} alt="Shree Seeds Tech Logo" style={{ height: '52px', width: 'auto', objectFit: 'contain' }} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="nav-links">
            {navItems.map((item) => {
              const isActive = getIsActive(item.path);
              return (
                <Link
                  key={item.id}
                  href={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  style={{ position: 'relative' }}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="navActiveUnderline"
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '2px',
                        backgroundColor: 'var(--primary-light)',
                        zIndex: 1
                      }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Theme Toggle & Inquiry Button */}
          <div className="nav-actions">
            {/* Theme Toggle Button */}
            <button 
              className="theme-toggle" 
              onClick={toggleTheme} 
              aria-label="Toggle visual theme"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                </svg>
              )}
            </button>

            {/* Quick Contact Button */}
            <Link 
              href="/contact" 
              className="btn btn-primary btn-consultation" 
              style={{ padding: '10px 20px', fontSize: '0.88rem' }}
            >
              <span>Quick Support</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m22 2-7 20-4-9-9-4Z"></path>
                <path d="M22 2 11 13"></path>
              </svg>
            </Link>

            {/* Mobile Hamburger Trigger */}
            <button 
              className={`hamburger ${mobileMenuOpen ? 'open' : ''}`} 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Animate mobile slide drawer & backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Mobile Menu Backdrop */}
            <motion.div 
              className="mobile-nav-backdrop open" 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Mobile Nav Slide-over Drawer */}
            <motion.div 
              className="mobile-nav-drawer open"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            >
              {/* Drawer Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <img src={shreeLogo} alt="Shree Seeds Tech Logo" style={{ height: '42px', width: 'auto', objectFit: 'contain' }} />
                </div>
                <button 
                  style={{ marginLeft: 'auto', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close Mobile Menu"
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-glow)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              {/* Dynamic Nav Links with Emojis */}
              <div className="mobile-nav-links">
                {[
                  { id: 'home', path: '/', label: 'Home Page', emoji: '🏠' },
                  { id: 'products', path: '/products', label: 'Seed Catalog', emoji: '🌱' },
                  { id: 'research', path: '/research', label: 'R&D Laboratory', emoji: '🔬' },
                  { id: 'about', path: '/about', label: 'Our Story', emoji: '📜' },
                  { id: 'contact', path: '/contact', label: 'Contact Us', emoji: '📞' }
                ].map((item) => (
                  <Link
                    key={item.id}
                    href={item.path}
                    className={`mobile-nav-link ${getIsActive(item.path) ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span style={{ fontSize: '1.25rem' }}>{item.emoji}</span>
                    <span>{item.label}</span>
                    <span className="arrow" style={{ marginLeft: 'auto', fontSize: '0.85rem', opacity: 0, transition: 'var(--transition)' }}>→</span>
                  </Link>
                ))}
              </div>

              {/* Brand Gujarati Slogan box */}
              <div style={{ margin: '12px 0', padding: '12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid var(--accent)', textAlign: 'center' }}>
                <p style={{ color: 'var(--primary-light)', fontWeight: 700, fontStyle: 'italic', fontSize: '0.85rem', marginBottom: '2px', fontFamily: 'var(--font-heading)' }}>
                  “ખેડૂત નો ગર્વ, ખેતર ની શાન”
                </p>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  “Sow better , Grow higher”
                </span>
              </div>

              {/* Drawer Footer Actions */}
              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                {/* Double contact action buttons */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <a 
                    href="tel:+918488893723" 
                    className="btn btn-secondary"
                    style={{ padding: '10px', fontSize: '0.82rem', borderRadius: '8px', display: 'flex', gap: '6px', whiteSpace: 'nowrap' }}
                  >
                    📞 Call Office
                  </a>
                  <a 
                    href="https://wa.me/918488893723" 
                    target="_blank" 
                    className="btn btn-primary"
                    style={{ padding: '10px', fontSize: '0.82rem', borderRadius: '8px', display: 'flex', gap: '6px', whiteSpace: 'nowrap' }}
                  >
                    💬 WhatsApp
                  </a>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)', padding: '10px 16px', borderRadius: '8px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>Dark Theme Mode</span>
                  <button 
                    className="theme-toggle" 
                    onClick={toggleTheme}
                    style={{ width: '32px', height: '32px', border: '1px solid var(--border-color)' }}
                  >
                    {theme === 'light' ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="4"></circle>
                        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
