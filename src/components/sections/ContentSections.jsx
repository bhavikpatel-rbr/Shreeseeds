'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, IconByName } from '../Icons';
import RichText from './RichText';
import { reveal } from './motion';

const accent = { color: 'var(--primary)' };

export function PageHeader({ data }) {
  return (
    <div className="container page-top">
      <header className="page-header">
        {data.badge && <span className="badge">{data.badge}</span>}
        <h1><RichText text={data.title} /></h1>
        {data.description && (
          data.descriptionStyle === 'serif'
            ? <p className="serif" style={{ fontSize: '1.6rem', color: 'var(--primary)' }}>{data.description}</p>
            : <p>{data.description}</p>
        )}
      </header>
    </div>
  );
}

function Checklist({ items, dark }) {
  if (!items?.length) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((t, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 600, color: dark ? '#fff' : undefined }}>
          <span style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', background: 'var(--lime)', color: 'var(--forest)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Check size={16} strokeWidth={3} />
          </span>
          {t}
        </div>
      ))}
    </div>
  );
}

export function ImageText({ data }) {
  const cap = data.caption;
  const image = (
    <motion.div className="why-image" style={{ minHeight: 440 }} {...reveal()}>
      {data.image && <img src={data.image} alt={data.imageAlt || ''} />}
      {cap?.title && (
        <div className="floating">
          <span className="strength-icon" style={{ minWidth: 48, height: 48 }}><IconByName name={cap.icon} size={22} /></span>
          <div>
            <strong>{cap.title}</strong>
            {cap.text && <div style={{ fontSize: '0.85rem', opacity: 0.75 }}>{cap.text}</div>}
          </div>
        </div>
      )}
    </motion.div>
  );
  const text = (
    <motion.div
      className="glass-panel"
      style={{ padding: 'clamp(28px, 4vw, 48px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}
      {...reveal(1)}
    >
      {data.title && (
        <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', letterSpacing: '-0.035em' }}>
          <RichText text={data.title} accentStyle={accent} />
        </h2>
      )}
      {data.lead && <p style={{ fontSize: '1.08rem', fontWeight: 500, lineHeight: 1.7 }}>{data.lead}</p>}
      {(data.paragraphs || []).map((p, i) => (
        <p key={i} style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{p}</p>
      ))}
      <Checklist items={data.checklist} />
    </motion.div>
  );
  return (
    <section className="container section-gap">
      <div className="why-grid">
        {data.imagePosition === 'right' ? <>{text}{image}</> : <>{image}{text}</>}
      </div>
    </section>
  );
}

function CenteredHead({ badge, title, subtitle, left }) {
  if (left) {
    return (
      <motion.div className="section-head" {...reveal()}>
        <div>
          {badge && <span className="badge">{badge}</span>}
          <h2 className="section-title"><RichText text={title} /></h2>
        </div>
        {subtitle && <p>{subtitle}</p>}
      </motion.div>
    );
  }
  return (
    <motion.div style={{ textAlign: 'center', marginBottom: 48 }} {...reveal()}>
      {badge && <span className="badge">{badge}</span>}
      <h2 className="section-title"><RichText text={title} /></h2>
      {subtitle && <p className="section-subtitle" style={{ marginBottom: 0 }}>{subtitle}</p>}
    </motion.div>
  );
}

export function StatCards({ data }) {
  const items = data.items || [];
  return (
    <section className="container section-gap">
      <CenteredHead left badge={data.badge} title={data.title} subtitle={data.subtitle} />
      <div className={items.length === 3 ? 'grid-3' : 'grid-4'}>
        {items.map((p, i) => (
          <motion.div key={i} className="strength-card hover-card" whileHover={{ y: -6 }} {...reveal(i)}>
            <div style={{ fontSize: 'clamp(2.4rem, 4vw, 3.2rem)', fontWeight: 700, letterSpacing: '-0.05em', lineHeight: 1, color: 'var(--primary)' }}>
              {p.value}
            </div>
            <h3 style={{ fontSize: '1.15rem' }}>{p.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{p.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Timeline({ data }) {
  return (
    <section className="container section-gap">
      <div style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-xl)', padding: 'clamp(36px, 6vw, 72px) clamp(18px, 4vw, 48px)' }}>
        <CenteredHead badge={data.badge} title={data.title} subtitle={data.subtitle} />
        <div className="rd-timeline">
          {(data.items || []).map((step, idx) => (
            <motion.div key={idx} className="rd-timeline-item" {...reveal(idx)}>
              <div className="rd-timeline-badge">{String(idx + 1).padStart(2, '0')}</div>
              <div className="rd-timeline-panel">
                <h3 style={{ fontSize: '1.2rem', marginBottom: 8 }}>{step.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', lineHeight: 1.7 }}>{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MissionVision({ data }) {
  const blocks = data.blocks || [];
  return (
    <section className="container section-gap">
      <div className={blocks.length === 1 ? '' : 'grid-2'} style={{ alignItems: 'stretch', gap: 20 }}>
        {blocks.map((block, i) => {
          const dark = block.style === 'dark';
          return (
            <motion.div
              key={i}
              className={dark ? 'grain' : 'glass-panel'}
              style={{
                padding: 'clamp(28px, 4vw, 48px)',
                borderRadius: 'var(--radius-lg)',
                background: dark ? 'var(--forest)' : undefined,
                color: dark ? '#fff' : undefined,
              }}
              {...reveal(i)}
            >
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', letterSpacing: '-0.035em', marginBottom: 24, color: dark ? '#fff' : undefined }}>
                <RichText text={block.title} accentStyle={{ color: dark ? 'var(--lime)' : 'var(--primary)' }} />
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
                {(block.items || []).map((item, j) => (
                  <li key={j} style={{ display: 'flex', gap: 12, lineHeight: 1.6, color: dark ? 'rgba(255,255,255,0.82)' : 'var(--text-muted)' }}>
                    <span style={{ flexShrink: 0, marginTop: 2, width: 22, height: 22, borderRadius: '50%', background: 'var(--lime)', color: 'var(--forest)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function NumberedCards({ data }) {
  const items = data.items || [];
  return (
    <section className="container section-gap">
      <CenteredHead left badge={data.badge} title={data.title} subtitle={data.subtitle} />
      <div className={items.length === 4 ? 'grid-4' : 'grid-3'}>
        {items.map((v, idx) => (
          <motion.div key={idx} className="strength-card hover-card" whileHover={{ y: -6 }} {...reveal(idx)}>
            <span className="serif" style={{ fontSize: '3rem', lineHeight: 1, color: 'var(--primary)' }}>{String(idx + 1).padStart(2, '0')}</span>
            <h3 style={{ fontSize: '1.25rem' }}>{v.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', lineHeight: 1.7 }}>{v.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Faq({ data }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="container section-gap">
      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'clamp(36px, 6vw, 72px) clamp(18px, 4vw, 48px)', borderRadius: 'var(--radius-xl)' }}>
        <CenteredHead badge={data.badge} title={data.title} subtitle={data.subtitle} />
        <div className="faq-list">
          {(data.items || []).map((faq, idx) => {
            const isOpen = open === idx;
            return (
              <motion.div key={idx} className="faq-card" {...reveal(idx)}>
                <button
                  type="button"
                  className="faq-header"
                  style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left', color: 'inherit', font: 'inherit' }}
                  onClick={() => setOpen(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question" style={{ color: isOpen ? 'var(--primary)' : 'var(--text-main)' }}>{faq.question}</span>
                  <motion.span className="faq-icon" animate={{ rotate: isOpen ? 135 : 0 }} transition={{ duration: 0.25 }}>
                    <Plus size={18} strokeWidth={2.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="faq-content">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
