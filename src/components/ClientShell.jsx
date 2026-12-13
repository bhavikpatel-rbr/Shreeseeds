"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { usePathname } from 'next/navigation';
import NavBar from './NavBar';
import Footer from './Footer';
import { ArrowUp, Chat } from './Icons';

const THEME_KEY = 'shree-seeds-theme-v2';

export default function ClientShell({ children, settings }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState('light');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') || 'light');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    try { localStorage.setItem(THEME_KEY, nextTheme); } catch (e) {}
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  return (
    <div id="root">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      <NavBar theme={theme} toggleTheme={toggleTheme} settings={settings} />

      <main className="main-content">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </main>

      <Footer settings={settings} />

      <div className="floating-scroll-controls">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              key="scroll-top"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="scroll-btn scroll-to-top"
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} strokeWidth={2.5} />
            </motion.button>
          )}
        </AnimatePresence>
        <motion.a
          href={`https://wa.me/${settings.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="scroll-btn whatsapp-fab"
          aria-label="Chat on WhatsApp"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
        >
          <Chat size={22} strokeWidth={2.2} />
        </motion.a>
      </div>
    </div>
  );
}
