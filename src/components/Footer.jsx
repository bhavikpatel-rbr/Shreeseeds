"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Facebook, Instagram, Chat, MapPin, Phone, Mail } from './Icons';
import RichText from './sections/RichText';

export default function Footer({ settings }) {
  const { brand, contact, social, navigation, footer } = settings;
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

  const whatsapp = `https://wa.me/${contact.whatsapp}`;

  return (
    <footer className="footer grain">
      <div className="container">
        {footer.ctaTitle && (
          <div className="footer-cta">
            <h2><RichText text={footer.ctaTitle} /></h2>
            {footer.ctaButton && (
              <a
                href={`${whatsapp}?text=${encodeURIComponent(contact.whatsappMessage || '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
                style={{ padding: '18px 30px', fontSize: '1rem' }}
              >
                {footer.ctaButton} <ArrowUpRight size={18} strokeWidth={2.5} />
              </a>
            )}
          </div>
        )}

        <div className="grid-4" style={{ gap: 40, alignItems: 'start', gridTemplateColumns: '1.4fr 1fr 1.2fr 1.2fr' }}>
          <div>
            <div className="footer-logo">
              <img src={brand.logo} alt={brand.name} />
            </div>
            {footer.description && <p className="footer-desc">{footer.description}</p>}
            <div className="social-icons">
              {social.facebook && <a href={social.facebook} className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} /></a>}
              {social.instagram && <a href={social.instagram} className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>}
              {contact.whatsapp && <a href={whatsapp} className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Chat size={18} /></a>}
            </div>
          </div>

          <div>
            <h4 className="footer-title">Explore</h4>
            <ul className="footer-links">
              {(navigation.items || []).map((item, i) => (
                <li key={i}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Registered Office</h4>
            <ul className="contact-info-list">
              {contact.address && (
                <li className="contact-info-item">
                  <MapPin size={16} strokeWidth={2.2} />
                  <span>{contact.address}</span>
                </li>
              )}
              {contact.phone && (
                <li className="contact-info-item">
                  <Phone size={16} strokeWidth={2.2} />
                  <div>
                    <a href={`tel:${contact.phone}`} style={{ display: 'block', fontWeight: 600, color: '#fff' }}>{contact.phoneDisplay || contact.phone}</a>
                    {contact.hours && <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{contact.hours}</span>}
                  </div>
                </li>
              )}
              {contact.email && (
                <li className="contact-info-item">
                  <Mail size={16} strokeWidth={2.2} />
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="footer-title">{footer.newsletterTitle || 'Newsletter'}</h4>
            {footer.newsletterText && <p style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.6 }}>{footer.newsletterText}</p>}
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
              />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                <ArrowRight size={18} strokeWidth={2.5} />
              </button>
            </form>
            {subscribed && (
              <p style={{ color: 'var(--lime)', fontSize: '0.85rem', marginTop: 10, fontWeight: 500 }}>
                Thank you! You're subscribed.
              </p>
            )}
          </div>
        </div>

        {footer.wordmark && <div className="footer-wordmark" aria-hidden="true">{footer.wordmark}</div>}

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {brand.legalName}. All rights reserved.</p>
          {brand.mantra && <span style={{ color: 'var(--lime)', fontWeight: 600, letterSpacing: '0.06em' }}>{brand.mantra}</span>}
        </div>
      </div>
    </footer>
  );
}
