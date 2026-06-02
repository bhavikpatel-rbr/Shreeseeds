"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const shreeLogo = '/logoshreeseed.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="grid-4" style={{ gap: '40px' }}>
          {/* Brand Info */}
          <div>
            <div className="footer-logo" style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <img src={shreeLogo} alt="Shree Seeds Tech Logo" style={{ height: '52px', width: 'auto', objectFit: 'contain' }} />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <p style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '1rem', fontStyle: 'italic', marginBottom: '4px', fontFamily: 'var(--font-heading)' }}>
                “ખેડૂત નો ગર્વ, ખેતર ની શાન”
              </p>
              <p style={{ fontSize: '0.85rem', opacity: 0.9, fontWeight: 500 }}>
                “Sow better , Grow higher”
              </p>
            </div>
            <p className="footer-desc" style={{ fontSize: '0.88rem' }}>
              Shree Seeds Tech LLP is a leading provider of high quality research backed seeds designed to maximize yields and farmers profitability. Estd. 2022.
            </p>
            <div className="social-icons">
              <a href="https://facebook.com" className="social-icon-btn" target="_blank" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://instagram.com" className="social-icon-btn" target="_blank" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"></path></svg>
              </a>
              <a href="https://wa.me/918488893723" className="social-icon-btn" target="_blank" aria-label="WhatsApp">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-title">Quick Navigation</h4>
            <ul className="footer-links">
              <li><Link href="/">Home Page</Link></li>
              <li><Link href="/products">Hybrid Crop Catalog</Link></li>
              <li><Link href="/research">R&D Laboratory</Link></li>
              <li><Link href="/about">About Shree Seeds</Link></li>
              <li><Link href="/contact">Contact & FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="footer-title">Registered Office</h4>
            <ul className="contact-info-list">
              <li className="contact-info-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <span style={{ fontSize: '0.88rem', lineHeight: '1.4' }}>
                  Shed no.6, Jay-6, Jay industrial, Junagadh-Dhoraji Road, Makhiyala, Junagadh, Gujarat - 362011
                </span>
              </li>
              <li className="contact-info-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <div>
                  <a href="tel:+918488893723" style={{ display: 'block', fontWeight: 600 }}>+91 84888 93723</a>
                  <span style={{ fontSize: '0.8rem', color: '#8da495' }}>Mon - Sat: 9:00 AM - 6:00 PM</span>
                </div>
              </li>
              <li className="contact-info-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                <a href="mailto:info@shreeseedstech.com">info@shreeseedstech.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="footer-title">Newsletter</h4>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.5 }}>
              Subscribe to receive crop tips, seasonal sowing guides, and new hybrid release announcements.
            </p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe to newsletter">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
              </button>
            </form>
            {subscribed && (
              <p style={{ color: 'var(--accent)', fontSize: '0.85rem', marginTop: '10px', fontWeight: '500' }}>
                ✓ Thank you! You've subscribed successfully.
              </p>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Shree Seeds Tech LLP. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.85rem' }}>HAR KISHAN, HAMARE SATH.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
