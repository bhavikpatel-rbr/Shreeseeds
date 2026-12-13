'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { ArrowRight, Close, MapPin, IconByName } from '../Icons';
import RichText from './RichText';
import { reveal } from './motion';
import { submitInquiry } from './inquiry';

function Spinner({ text }) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px', margin: 'auto' }}>
      <div style={{ width: 50, height: 50, border: '4px solid var(--primary-glow)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 20px' }} />
      <h4 style={{ fontSize: '1.2rem' }}>{text}</h4>
    </div>
  );
}

function Success({ title, text, buttonLabel, onClick }) {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px', backgroundColor: 'var(--primary-glow)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-light)', margin: 'auto' }}>
      <span style={{ fontSize: '3rem', color: 'var(--primary)' }}>✓</span>
      <h4 style={{ fontSize: '1.25rem', marginTop: 16, fontWeight: 700 }}>{title}</h4>
      <p style={{ fontSize: '0.9rem', marginTop: 8, lineHeight: 1.5 }}>{text}</p>
      <button className="btn btn-primary" style={{ marginTop: 20, padding: '10px 20px', fontSize: '0.88rem' }} onClick={onClick}>{buttonLabel}</button>
    </div>
  );
}

/* ---------------- Contact page: info cards + form ---------------- */

const EMPTY_CONTACT = { name: '', phone: '', email: '', cropInterest: '', state: 'Gujarat', message: '' };

export function ContactForm({ data, settings }) {
  const contact = settings?.contact || {};
  const brand = settings?.brand || {};
  const cropOptions = data.cropOptions || [];
  const [form, setForm] = useState({ ...EMPTY_CONTACT, cropInterest: cropOptions[0] || '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [error, setError] = useState('');

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setStatus('sending');
    setError('');
    const res = await submitInquiry({
      source: 'contact',
      name: form.name,
      phone: form.phone,
      email: form.email,
      location: form.state,
      cropInterest: form.cropInterest,
      message: form.message,
      website: form.website,
    });
    if (!res.ok) { setError(res.error); setStatus('idle'); return; }
    setForm({ ...EMPTY_CONTACT, cropInterest: cropOptions[0] || '' });
    setStatus('sent');
  };

  return (
    <section className="container section-gap">
      <div className="grid-2" style={{ gap: 24, alignItems: 'flex-start' }}>
        <motion.div {...reveal()} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {(data.cards || []).map((c, i) => (
            <div key={i} className="glass-panel" style={{ borderRadius: 'var(--radius-md)', padding: '20px 24px', display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: 'var(--primary-glow)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <IconByName name={c.icon} size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 2 }}>{c.title}</h3>
                {c.href
                  ? <a href={c.href} style={{ fontSize: '1.02rem', color: 'var(--primary-light)', fontWeight: 700 }}>{c.value}</a>
                  : <span style={{ fontSize: '0.95rem', color: 'var(--primary-light)', fontWeight: 700 }}>{c.value}</span>}
                {c.text && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{c.text}</p>}
              </div>
            </div>
          ))}

          {contact.address && (
            <div className="glass-panel" style={{ padding: 16, borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase' }}>{data.addressTitle}</span>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.4 }}>{contact.address}</h4>
              <div style={{ width: '100%', height: 160, backgroundColor: 'var(--bg-secondary)', borderRadius: 14, overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
                <div style={{ position: 'absolute', inset: 0, opacity: 0.15, background: 'radial-gradient(circle, #05472a 10%, transparent 10.5%)', backgroundSize: '15px 15px' }} />
                <div style={{ zIndex: 1, textAlign: 'center', padding: 12 }}>
                  <span style={{ display: 'inline-flex', width: 44, height: 44, borderRadius: '50%', background: 'var(--forest)', color: 'var(--lime)', alignItems: 'center', justifyContent: 'center', marginBottom: 6 }}><MapPin size={20} /></span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, display: 'block' }}>{brand.legalName}</span>
                  <span style={{ fontSize: '0.75rem', display: 'block', color: 'var(--text-muted)' }}>{contact.city}</span>
                  {contact.mapUrl && (
                    <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem', marginTop: 10 }}>Open in Maps</a>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div className="glass-panel" style={{ padding: '40px 32px' }} {...reveal(1)}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: 8, letterSpacing: '-0.035em' }}>
            <RichText text={data.formTitle} accentStyle={{ color: 'var(--primary)' }} />
          </h3>
          {data.formDescription && <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 24 }}>{data.formDescription}</p>}

          {status === 'sending' ? (
            <Spinner text="Sending…" />
          ) : status === 'sent' ? (
            <Success title={data.successTitle} text={data.successText} buttonLabel="Submit another inquiry" onClick={() => setStatus('idle')} />
          ) : (
            <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'relative' }}>
              <input type="text" name="website" value={form.website || ''} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              {error && <p role="alert" style={{ color: 'var(--brand-red)', fontWeight: 600, fontSize: '0.9rem' }}>{error}</p>}
              <div className="form-group">
                <label htmlFor="contact-name">Your Full Name *</label>
                <input id="contact-name" name="name" required placeholder="Enter your name" className="form-input" value={form.name} onChange={onChange} />
              </div>
              <div className="form-group">
                <label htmlFor="contact-phone">Contact Phone Number *</label>
                <input id="contact-phone" type="tel" name="phone" required placeholder="10-digit mobile number" className="form-input" value={form.phone} onChange={onChange} />
              </div>
              <div className="form-group">
                <label htmlFor="contact-state">Your State / District</label>
                <input id="contact-state" name="state" placeholder="e.g., Gujarat" className="form-input" value={form.state} onChange={onChange} />
              </div>
              {cropOptions.length > 0 && (
                <div className="form-group">
                  <label htmlFor="contact-crop">Crop Interest</label>
                  <select id="contact-crop" name="cropInterest" className="form-input" value={form.cropInterest} onChange={onChange}>
                    {cropOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              )}
              <div className="form-group">
                <label htmlFor="contact-msg">Your Message / Request</label>
                <textarea id="contact-msg" name="message" rows="4" placeholder="Land size, pricing questions…" className="form-input" style={{ resize: 'none' }} value={form.message} onChange={onChange} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 16, fontSize: '1rem' }}>
                {data.submitLabel || 'Submit'} <ArrowRight size={16} strokeWidth={2.5} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Products page: filterable catalog + enquiry drawer ---------------- */

const EMPTY_ENQUIRY = { name: '', phone: '', state: 'Gujarat', quantity: '10', sowingSeason: 'Kharif' };

function Catalog({ data, products }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const urlFilter = searchParams.get('category') || 'all';
  const [filter, setFilter] = useState(urlFilter);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_ENQUIRY);
  const labels = data.specLabels || {};

  useEffect(() => { setFilter(urlFilter); }, [urlFilter]);

  const tabs = [{ id: 'all', label: data.allLabel || 'All' }, ...(data.categories || [])];
  const list = filter === 'all' ? products : products.filter((p) => p.category === filter);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setStatus('sending');
    setError('');
    const res = await submitInquiry({
      source: 'product',
      name: form.name,
      phone: form.phone,
      product: selected.name,
      quantity: `${form.quantity} packets/bags (${selected.packaging})`,
      location: form.state,
      season: form.sowingSeason,
      website: form.website,
    });
    if (!res.ok) { setError(res.error); setStatus('idle'); return; }
    setForm(EMPTY_ENQUIRY);
    setStatus('sent');
  };

  return (
    <>
      <div className="category-tab-container">
        {tabs.map((cat) => (
          <button
            key={cat.id}
            className={`category-tab ${filter === cat.id ? 'active' : ''}`}
            onClick={() => {
              setFilter(cat.id);
              router.replace(`${pathname}?category=${cat.id}`, { scroll: false });
            }}
          >
            {filter === cat.id && <motion.span layoutId="catPill" className="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            {cat.label}
          </button>
        ))}
      </div>

      {list.length > 0 ? (
        <motion.div layout className="grid-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                whileHover={{ y: -6 }}
                className="product-card hover-card"
              >
                <div className="product-img-wrapper">
                  <img src={p.image} alt={p.name} className="product-img" />
                  <span className="product-category-tag">{p.categoryLabel}</span>
                </div>
                <div className="product-body">
                  <h3 style={{ fontSize: '1.3rem' }}>{p.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>{p.benefits}</p>
                  {p.cropsRepresented && <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>{p.cropsRepresented}</div>}
                  <div className="product-spec-list" style={{ marginTop: 'auto' }}>
                    {['yield', 'spacing', 'duration', 'packaging'].map((k) => (
                      <div key={k} className="product-spec-item">
                        <span className="product-spec-label">{labels[k] || k}</span>
                        <span className="product-spec-value">{p[k]}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: 8 }}
                    onClick={() => { setSelected(p); setStatus('idle'); setError(''); }}
                  >
                    <span>{data.buttonLabel || 'Request Price'}</span>
                    <ArrowRight size={16} strokeWidth={2.5} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)' }}>
          <span style={{ fontSize: '3rem' }}>🌱</span>
          <h3 style={{ marginTop: 16, fontSize: '1.25rem' }}>{data.emptyTitle}</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: 400, margin: '8px auto 0' }}>{data.emptyText}</p>
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <>
            <motion.div className="inquiry-drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} />
            <motion.div
              className="inquiry-drawer"
              initial={{ x: '110%' }}
              animate={{ x: 0 }}
              exit={{ x: '110%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="inquiry-drawer-header">
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase' }}>Seed Booking Desk</span>
                  <h3 style={{ fontSize: '1.25rem', marginTop: 2 }}>Request Wholesale Pricing</h3>
                </div>
                <button className="inquiry-drawer-close" onClick={() => setSelected(null)} aria-label="Close">
                  <Close size={20} strokeWidth={2.5} />
                </button>
              </div>

              {status === 'sending' ? (
                <Spinner text="Sending seed inquiry…" />
              ) : status === 'sent' ? (
                <Success title="Inquiry sent!" text="Our sales representative will contact you shortly." buttonLabel="Close" onClick={() => setSelected(null)} />
              ) : (
                <form className="inquiry-form" onSubmit={onSubmit} style={{ position: 'relative' }}>
                  <input type="text" name="website" value={form.website || ''} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
                  {error && <p role="alert" style={{ color: 'var(--brand-red)', fontWeight: 600, fontSize: '0.9rem' }}>{error}</p>}
                  <div style={{ display: 'flex', gap: 16, backgroundColor: 'var(--bg-secondary)', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                    <img src={selected.image} alt={selected.name} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 10 }} />
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Seed variety</span>
                      <h4 style={{ fontSize: '0.95rem', color: 'var(--primary)' }}>{selected.name}</h4>
                      <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Standard pack: {selected.packaging}</span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="inquiry-name">Your Full Name *</label>
                    <input id="inquiry-name" name="name" required placeholder="Enter your name" className="form-input" value={form.name} onChange={onChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inquiry-phone">Mobile Number (WhatsApp) *</label>
                    <input id="inquiry-phone" type="tel" name="phone" required placeholder="10-digit mobile number" className="form-input" value={form.phone} onChange={onChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inquiry-state">Your Location (District / State)</label>
                    <input id="inquiry-state" name="state" placeholder="e.g., Junagadh, Gujarat" className="form-input" value={form.state} onChange={onChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inquiry-qty">Quantity Required (Packets/Bags)</label>
                    <input id="inquiry-qty" type="number" name="quantity" min="1" className="form-input" value={form.quantity} onChange={onChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inquiry-season">Planned Sowing Season</label>
                    <select id="inquiry-season" name="sowingSeason" className="form-input" value={form.sowingSeason} onChange={onChange}>
                      <option value="Kharif">Kharif Season (Monsoon)</option>
                      <option value="Rabi">Rabi Season (Winter)</option>
                      <option value="Zaid">Zaid / Summer Season</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-accent" style={{ width: '100%', marginTop: 8, padding: 14, fontSize: '1rem' }}>
                    Submit Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function ProductCatalog({ data, products = [] }) {
  return (
    <section className="container section-gap" style={{ minHeight: '50vh' }}>
      <Suspense fallback={<div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Loading seed catalog…</div>}>
        <Catalog data={data} products={products} />
      </Suspense>
    </section>
  );
}
