'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Send, Sprout, Shield, IconByName } from '../Icons';
import RichText, { plainText } from './RichText';
import { reveal } from './motion';

const fadeIn = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
});

export function Hero({ data }) {
  const { image, tags = [], titleLines = [], description, primaryButton, secondaryButton, cards = [] } = data;
  return (
    <div className="hero-wrap">
      <section className="hero-section">
        {image && <img src={image} alt="" className="hero-bg-image" />}
        <div className="hero-overlay"></div>
        <div className="hero-container">
          <div>
            {tags.length > 0 && (
              <motion.div className="hero-tags" {...fadeIn(0)}>
                {tags.map((t, i) => (
                  <span key={i} className={`hero-tag ${t.style === 'lime' ? 'lime' : ''}`}>
                    {t.icon && <IconByName name={t.icon} size={14} strokeWidth={2.5} />}
                    {t.text}
                  </span>
                ))}
              </motion.div>
            )}
            <h1 className="hero-title">
              {titleLines.map((line, i) => (
                <span key={i} className="line"><span><RichText text={line} /></span></span>
              ))}
            </h1>
            {description && <motion.p className="hero-description" {...fadeIn(0.35)}>{description}</motion.p>}
            <motion.div className="hero-btns" {...fadeIn(0.45)}>
              {primaryButton?.label && (
                <Link href={primaryButton.href || '/'} className="btn btn-accent" style={{ padding: '16px 28px' }}>
                  {primaryButton.label} <ArrowRight size={18} strokeWidth={2.5} />
                </Link>
              )}
              {secondaryButton?.label && (
                <Link href={secondaryButton.href || '/'} className="btn btn-ghost-light" style={{ padding: '16px 28px' }}>
                  {secondaryButton.label}
                </Link>
              )}
            </motion.div>
          </div>
          {cards.length > 0 && (
            <motion.div className="hero-side" {...fadeIn(0.55)}>
              {cards.map((c, i) => (
                <div key={i} className={`hero-glass-card ${c.style === 'lime' ? 'lime' : ''}`}>
                  <div className="big"><RichText text={c.big} /></div>
                  <div className="small">{c.small}</div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

export function Marquee({ data }) {
  const items = data.items || [];
  if (!items.length) return null;
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-item">
            {items.map((m, i) => (
              <React.Fragment key={`${dup}-${i}`}>
                <span className={i % 2 ? 'serif' : ''}>{m}</span>
                <span className="star">✦</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHead({ badge, title, subtitle, action }) {
  return (
    <motion.div className="section-head" {...reveal()}>
      <div>
        {badge && <span className="badge">{badge}</span>}
        <h2 className="section-title"><RichText text={title} /></h2>
      </div>
      {action || (subtitle && <p>{subtitle}</p>)}
    </motion.div>
  );
}

const BENTO_STYLE = { image: 'image', lime: 'limecard', dark: 'dark', light: '' };
const BENTO_SIZE = { large: 'span-2 row-2', wide: 'span-2', tall: 'row-2', normal: '' };

export function CategoryBento({ data }) {
  const router = useRouter();
  const items = data.items || [];
  const total = String(items.length).padStart(2, '0');
  return (
    <section className="py-section">
      <div className="container">
        <SectionHead badge={data.badge} title={data.title} subtitle={data.subtitle} />
        <div className="bento">
          {items.map((c, i) => {
            const isImage = c.style === 'image' && c.image;
            const num = `${String(i + 1).padStart(2, '0')} / ${total}`;
            return (
              <motion.button
                key={i}
                type="button"
                className={`bento-card ${isImage ? 'image' : BENTO_STYLE[c.style] || ''} ${BENTO_SIZE[c.size] || ''}`}
                onClick={() => router.push(c.href || `/products?category=${c.category}`)}
                {...reveal(i)}
              >
                {isImage && <img src={c.image} alt="" />}
                <div className="bento-top">
                  {isImage ? <span className="num">{num}</span> : <span className="bento-icon"><IconByName name={c.icon} size={26} strokeWidth={1.8} /></span>}
                  <span className="bento-arrow"><ArrowRight size={18} /></span>
                </div>
                <div>
                  {!isImage && <span className="num">{num}</span>}
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  {c.crops && <div className="crops">{c.crops}</div>}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Stats({ data }) {
  const items = data.items || [];
  return (
    <section className="container">
      <motion.div className="stats-band" style={{ gridTemplateColumns: `repeat(${Math.min(items.length, 4) || 1}, 1fr)` }} {...reveal()}>
        {items.map((s, i) => (
          <div key={i} className="stat">
            <div className="value"><RichText text={s.value} /></div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export function FeaturedProducts({ data }) {
  const router = useRouter();
  const action = data.button?.label ? (
    <Link href={data.button.href || '/products'} className="btn btn-secondary">
      {data.button.label} <ArrowRight size={16} strokeWidth={2.5} />
    </Link>
  ) : null;
  return (
    <section className="py-section">
      <div className="container">
        <SectionHead badge={data.badge} title={data.title} action={action} />
        <div className="featured-crops-container">
          {(data.items || []).map((f, i) => (
            <motion.article key={i} className="featured-crop-card" {...reveal(i)}>
              <div className="featured-crop-media">
                <img src={f.image} alt={f.name} className="featured-crop-img" />
                {f.tag && <span className="featured-chip">{f.tag}</span>}
                {f.metric && <span className="featured-metric">{f.metric}<small>{f.metricLabel}</small></span>}
              </div>
              <div className="featured-crop-content">
                <h3>{f.name}</h3>
                <p>{f.text}</p>
                <button
                  className="btn btn-secondary"
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  onClick={() => router.push(f.href || `/products?category=${f.category}`)}
                >
                  {data.cardButtonLabel || 'View details'} <ArrowUpRight size={16} strokeWidth={2.5} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureList({ data }) {
  const cap = data.imageCaption;
  return (
    <section className="container" style={{ paddingBottom: 'clamp(4.5rem, 9vw, 8rem)' }}>
      <SectionHead badge={data.badge} title={data.title} />
      <div className="why-grid">
        <motion.div className="why-image" {...reveal()}>
          {data.image && <img src={data.image} alt={plainText(cap?.title)} />}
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
        <div className="why-list">
          {(data.items || []).map((w, i) => (
            <motion.div key={i} className="why-item" {...reveal(i)}>
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </motion.div>
          ))}
          {data.button?.label && (
            <Link href={data.button.href || '/'} className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
              <Shield size={16} /> {data.button.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function Chatbot({ data }) {
  const bodyRef = useRef(null);
  const [messages, setMessages] = useState([{ sender: 'bot', text: data.greeting }]);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages]);

  const send = (text) => {
    const query = (text ?? input).trim();
    if (!query) return;
    setMessages((m) => [...m, { sender: 'user', text: query }]);
    setInput('');
    const q = query.toLowerCase();
    const match = (data.replies || []).find((r) => (r.keywords || []).some((k) => k && q.includes(String(k).toLowerCase())));
    setTimeout(() => setMessages((m) => [...m, { sender: 'bot', text: match?.text || data.fallback }]), 700);
  };

  return (
    <section className="py-section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container grid-2">
        <motion.div {...reveal()}>
          {data.badge && <span className="badge">{data.badge}</span>}
          <h2 className="section-title" style={{ textAlign: 'left' }}><RichText text={data.title} /></h2>
          {data.description && (
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: 28, lineHeight: 1.7 }}>{data.description}</p>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(data.questions || []).map((q, i) => (
              <button key={i} className="prompt-chip" onClick={() => send(q)}>
                <span>{q}</span>
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div {...reveal(1)}>
          <div className="ai-chatbot-widget">
            <div className="ai-chatbot-header">
              <div className="ai-chatbot-avatar"><Sprout size={22} /></div>
              <div className="ai-chatbot-status">
                <span className="name">{data.botName}</span>
                <span className="status-dot">{data.status}</span>
              </div>
            </div>
            <div className="ai-chatbot-body" ref={bodyRef}>
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0.94, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                  className={`chat-bubble ${msg.sender === 'bot' ? 'chat-bubble-bot' : 'chat-bubble-user'}`}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>
            <div className="ai-chatbot-footer">
              <input
                type="text"
                placeholder={data.placeholder}
                className="chatbot-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                aria-label="Message the assistant"
              />
              <button className="chatbot-send-btn" onClick={() => send()} aria-label="Send message">
                <Send size={18} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

