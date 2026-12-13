"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Moon, Sun, Close, Phone, Chat } from './Icons';

export default function NavBar({ theme, toggleTheme, settings }) {
  const pathname = usePathname();
  const { brand, contact, navigation } = settings;
  const shreeLogo = brand.logo;
  const navItems = (navigation.items || []).map((item, i) => ({ id: `${i}-${item.href}`, path: item.href, label: item.label }));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => { setMobileMenuOpen(false); }, [pathname]);

  const isActive = (itemPath) => (itemPath === '/' ? pathname === '/' : pathname.startsWith(itemPath));
  const ThemeIcon = theme === 'light' ? Moon : Sun;

  return (
    <>
      <header className="navbar-header">
        <div className="container navbar-container">
          <Link href="/" className="nav-logo" aria-label={`${brand.name} home`}>
            <img src={shreeLogo} alt={brand.name} />
          </Link>

          <nav className="nav-links" aria-label="Main">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link key={item.id} href={item.path} className={`nav-link ${active ? 'active' : ''}`}>
                  {active && (
                    <motion.span
                      layoutId="navPill"
                      className="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              <ThemeIcon size={18} />
            </button>

            {navigation.ctaLabel && (
            <Link href={navigation.ctaHref || '/contact'} className="btn btn-primary btn-consultation">
              <span>{navigation.ctaLabel}</span>
              <span className="btn-icon"><ArrowUpRight size={16} strokeWidth={2.5} /></span>
            </Link>
            )}

            <button
              className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="mobile-nav-drawer"
              initial={{ x: '110%' }}
              animate={{ x: 0 }}
              exit={{ x: '110%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                <div style={{ background: '#fff', padding: '4px 10px', borderRadius: 12 }}>
                  <img src={shreeLogo} alt={brand.name} style={{ height: 38, width: 'auto' }} />
                </div>
                <button className="inquiry-drawer-close" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <Close size={18} strokeWidth={2.5} />
                </button>
              </div>

              <div className="mobile-nav-links">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <Link href={item.path} className={`mobile-nav-link ${isActive(item.path) ? 'active' : ''}`}>
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div style={{ marginTop: 'auto', paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p className="serif" style={{ fontSize: '1.4rem', color: 'var(--primary)', lineHeight: 1.2 }}>
                  {brand.sloganGu}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <a href={`tel:${contact.phone}`} className="btn btn-secondary" style={{ padding: 12 }}>
                    <Phone size={16} /> Call
                  </a>
                  <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: 12 }}>
                    <Chat size={16} /> WhatsApp
                  </a>
                </div>
                <button className="btn btn-secondary" onClick={toggleTheme} style={{ padding: 12 }}>
                  <ThemeIcon size={16} /> {theme === 'light' ? 'Dark mode' : 'Light mode'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
