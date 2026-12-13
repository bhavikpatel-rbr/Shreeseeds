'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import { deleteInquiry, updateInquiry } from './actions';

const STATUS = {
  new: { label: 'New', className: 'is-new' },
  contacted: { label: 'Contacted', className: 'is-contacted' },
  closed: { label: 'Closed', className: 'is-closed' },
};
const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const digits = (p) => String(p || '').replace(/\D/g, '');
const waNumber = (p) => { const d = digits(p); return d.length === 10 ? `91${d}` : d; };

export default function InquiriesInbox({ initial, canDelete }) {
  const [items, setItems] = useState(initial);
  const [status, setStatus] = useState('all');
  const [source, setSource] = useState('all');
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState(initial.find((i) => i.status === 'new')?.id || initial[0]?.id || null);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState(null);
  const [pending, startTransition] = useTransition();

  const open = items.find((i) => i.id === openId) || null;
  useEffect(() => { setNote(open?.note || ''); }, [openId]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items.filter((i) => (status === 'all' || i.status === status)
      && (source === 'all' || i.source === source)
      && (!term || [i.name, i.phone, i.email, i.location, i.product, i.cropInterest, i.message, i.note].some((v) => v?.toLowerCase().includes(term))));
  }, [items, status, source, q]);
  const counts = useMemo(() => Object.fromEntries(Object.keys(STATUS).map((s) => [s, items.filter((i) => i.status === s).length])), [items]);

  const update = (id, change, message) => startTransition(async () => {
    const res = await updateInquiry(id, change);
    if (!res.ok) return setToast({ kind: 'error', text: res.error });
    setItems((list) => list.map((i) => (i.id === id ? res.inquiry : i)));
    if (message) setToast({ kind: 'ok', text: message });
  });

  const remove = () => {
    if (!open || !window.confirm(`Delete the inquiry from ${open.name}? This cannot be undone.`)) return;
    startTransition(async () => {
      const res = await deleteInquiry(open.id);
      if (!res.ok) return setToast({ kind: 'error', text: res.error });
      setItems((list) => list.filter((i) => i.id !== open.id));
      setOpenId(null);
      setToast({ kind: 'ok', text: 'Inquiry deleted.' });
    });
  };

  const details = open ? [
    ['Phone', open.phone],
    ['Email', open.email],
    ['Location', open.location],
    ['Crop interest', open.cropInterest],
    ['Seed variety', open.product],
    ['Quantity', open.quantity],
    ['Sowing season', open.season],
  ].filter(([, v]) => v) : [];

  return (
    <div className="adm-page adm-page-wide">
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Leads</p>
          <h1>Inquiries <span className="serif">inbox</span></h1>
          <p className="adm-muted">Every contact form and price request from the website lands here.</p>
        </div>
        <a href="/admin/api/inquiries" className="adm-btn adm-btn-ghost">⬇ Download Excel (CSV)</a>
      </header>

      <div className="adm-inbox-filters">
        <div className="adm-tabs">
          <button type="button" className={status === 'all' ? 'is-on' : ''} onClick={() => setStatus('all')}>All <span>{items.length}</span></button>
          {Object.entries(STATUS).map(([k, s]) => (
            <button key={k} type="button" className={status === k ? 'is-on' : ''} onClick={() => setStatus(k)}>{s.label} <span>{counts[k]}</span></button>
          ))}
        </div>
        <select className="adm-input adm-input-sm" value={source} onChange={(e) => setSource(e.target.value)} aria-label="Form">
          <option value="all">All forms</option>
          <option value="contact">Contact page</option>
          <option value="product">Price requests</option>
        </select>
        <input className="adm-input adm-input-sm" placeholder="Search name, phone, crop…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
      </div>

      <div className="adm-split">
        <div className="adm-card adm-product-list">
          {!shown.length && <p className="adm-muted" style={{ padding: 16 }}>{items.length ? 'No inquiries match.' : 'No inquiries yet. Website form submissions will appear here.'}</p>}
          <ul>
            {shown.map((i) => (
              <li key={i.id}>
                <button type="button" className={`adm-inbox-row ${openId === i.id ? 'is-active' : ''} ${i.status === 'new' ? 'is-unread' : ''}`} onClick={() => setOpenId(i.id)}>
                  <span className="adm-inbox-top">
                    <strong>{i.name}</strong>
                    <span className={`adm-status ${STATUS[i.status]?.className}`}>{STATUS[i.status]?.label}</span>
                  </span>
                  <span className="adm-inbox-sub">{i.source === 'product' ? `Price request · ${i.product || ''}` : `Contact · ${i.cropInterest || 'General'}`}</span>
                  <span className="adm-help">{fmt.format(new Date(i.createdAt))} · {i.location || '—'}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="adm-card adm-product-edit">
          {!open ? (
            <div className="adm-empty"><p className="adm-muted">Choose an inquiry on the left.</p></div>
          ) : (
            <>
              <div className="adm-product-edit-head">
                <p className="adm-eyebrow">{open.source === 'product' ? 'Price request' : 'Contact form'} · {fmt.format(new Date(open.createdAt))}</p>
                <h2>{open.name}</h2>
              </div>
              <div className="adm-inbox-actions">
                <a className="adm-btn adm-btn-primary adm-btn-sm" href={`tel:${digits(open.phone)}`}>📞 Call</a>
                <a className="adm-btn adm-btn-ghost adm-btn-sm" href={`https://wa.me/${waNumber(open.phone)}?text=${encodeURIComponent(`Namaste ${open.name}, Shree Seeds Tech thi vaat kariye chhiye.`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                {open.email && <a className="adm-btn adm-btn-ghost adm-btn-sm" href={`mailto:${open.email}`}>Email</a>}
              </div>
              <dl className="adm-details">
                {details.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
              </dl>
              {open.message && (<div><p className="adm-field-label">Message</p><p className="adm-message">{open.message}</p></div>)}

              <div className="adm-field">
                <span className="adm-field-label">Status</span>
                <div className="adm-seg adm-seg-lg">
                  {Object.entries(STATUS).map(([k, s]) => (
                    <button key={k} type="button" className={open.status === k ? 'is-on' : ''} disabled={pending} onClick={() => update(open.id, { status: k }, `Marked as ${s.label.toLowerCase()}.`)}>{s.label}</button>
                  ))}
                </div>
              </div>
              <label className="adm-field">
                <span className="adm-field-label">Internal note (only admins see this)</span>
                <textarea className="adm-input" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Called on Monday, wants 50 bags before Kharif" />
              </label>
              <div className="adm-savebar adm-savebar-inline">
                <span className="adm-muted">{note !== (open.note || '') ? 'Note not saved' : ''}</span>
                {canDelete && <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm adm-text-danger" onClick={remove} disabled={pending}>Delete</button>}
                <button type="button" className="adm-btn adm-btn-primary" disabled={pending || note === (open.note || '')} onClick={() => update(open.id, { note }, 'Note saved.')}>Save note</button>
              </div>
            </>
          )}
        </div>
      </div>

      {toast && <div key={toast.text} className={`adm-toast ${toast.kind === 'error' ? 'is-error' : ''}`} role="status">{toast.text}</div>}
    </div>
  );
}
