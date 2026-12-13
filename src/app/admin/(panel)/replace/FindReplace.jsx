'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { findText, replaceText } from './actions';

export default function FindReplace() {
  const [term, setTerm] = useState('');
  const [replacement, setReplacement] = useState('');
  const [opts, setOpts] = useState({ matchCase: false, wholeWord: false });
  const [result, setResult] = useState(null); // { groups, total, capped, term, opts }
  const [picked, setPicked] = useState(new Set());
  const [message, setMessage] = useState(null);
  const [pending, startTransition] = useTransition();

  const search = (e) => {
    e?.preventDefault();
    setMessage(null);
    startTransition(async () => {
      const res = await findText(term, opts);
      if (!res.ok) { setResult(null); return setMessage({ kind: 'error', text: res.error }); }
      setResult({ ...res, term, opts });
      setPicked(new Set(res.groups.map((g) => g.key)));
    });
  };

  const replace = () => {
    if (!result || !picked.size) return;
    const n = result.groups.filter((g) => picked.has(g.key)).reduce((a, g) => a + g.hits.length, 0);
    if (!window.confirm(`Replace ${n} × “${result.term}” with “${replacement}” in ${picked.size} place${picked.size > 1 ? 's' : ''}? Each change can be undone from History.`)) return;
    startTransition(async () => {
      const res = await replaceText(result.term, replacement, result.opts, [...picked]);
      if (!res.ok) return setMessage({ kind: 'error', text: res.error });
      setMessage({ kind: 'ok', text: `Done — ${res.changedTexts} replacement${res.changedTexts === 1 ? '' : 's'} in ${res.changedItems} place${res.changedItems === 1 ? '' : 's'}. The website is updated.` });
      setResult(null);
    });
  };

  const toggle = (key) => setPicked((s) => { const n = new Set(s); n.has(key) ? n.delete(key) : n.add(key); return n; });

  return (
    <div className="adm-page">
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Power tool</p>
          <h1>Find &amp; <span className="serif">replace</span></h1>
          <p className="adm-muted">Change a word, phone number or name everywhere on the website at once — sections, page titles, products and settings.</p>
        </div>
        <Link href="/admin/history" className="adm-btn adm-btn-ghost">History ↺</Link>
      </header>

      <form className="adm-card adm-settings-form" onSubmit={search}>
        <div className="adm-form-row" style={{ margin: 0 }}>
          <label className="adm-field">Find<input className="adm-input" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="e.g. 84888 93723" required /></label>
          <label className="adm-field">Replace with<input className="adm-input" value={replacement} onChange={(e) => setReplacement(e.target.value)} placeholder="new text (can be empty)" /></label>
        </div>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
          <label className="adm-check" style={{ margin: 0 }}><input type="checkbox" checked={opts.matchCase} onChange={(e) => setOpts({ ...opts, matchCase: e.target.checked })} /> Match capital letters</label>
          <label className="adm-check" style={{ margin: 0 }}><input type="checkbox" checked={opts.wholeWord} onChange={(e) => setOpts({ ...opts, wholeWord: e.target.checked })} /> Whole word only</label>
          <button type="submit" className="adm-btn adm-btn-primary" disabled={pending} style={{ marginLeft: 'auto' }}>{pending && !result ? 'Searching…' : 'Find'}</button>
        </div>
        {message && <p className={message.kind === 'error' ? 'adm-error' : 'adm-success'} role="status">{message.text}</p>}
      </form>

      {result && (
        <div className="adm-card">
          <div className="adm-replace-head">
            <div>
              <h2>{result.total} match{result.total === 1 ? '' : 'es'} in {result.groups.length} place{result.groups.length === 1 ? '' : 's'}</h2>
              {result.capped && <p className="adm-help">Showing the first {result.total}. Make the search more specific to see all.</p>}
            </div>
            {result.groups.length > 0 && (
              <button type="button" className="adm-btn adm-btn-primary" onClick={replace} disabled={pending || !picked.size}>
                {pending ? 'Replacing…' : `Replace in ${picked.size} selected`}
              </button>
            )}
          </div>
          {!result.groups.length && <p className="adm-muted">Nothing found.</p>}
          <ul className="adm-replace-list">
            {result.groups.map((g) => (
              <li key={g.key}>
                <label className="adm-check" style={{ margin: 0 }}>
                  <input type="checkbox" checked={picked.has(g.key)} onChange={() => toggle(g.key)} />
                  <strong>{g.title}</strong>
                </label>
                <Link href={g.link} className="adm-help" style={{ marginLeft: 'auto' }}>open ↗</Link>
                <div className="adm-replace-hits">
                  {g.hits.map((h, i) => (
                    <p key={i}>
                      <span className="adm-help">{h.path}: </span>
                      …{h.before}<mark>{h.match}</mark>{picked.has(g.key) && <ins>{replacement}</ins>}{h.after}…
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
