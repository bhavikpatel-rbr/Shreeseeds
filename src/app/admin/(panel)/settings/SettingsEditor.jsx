'use client';

import { useEffect, useState, useTransition } from 'react';
import SchemaForm from '../_components/SchemaForm';
import { SETTINGS_SCHEMAS } from '../../../../components/sections/schemas';
import { saveSetting } from './actions';

const KEYS = Object.keys(SETTINGS_SCHEMAS);

export default function SettingsEditor({ initial }) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [tab, setTab] = useState(KEYS[0]);
  const [toast, setToast] = useState(null);
  const [pending, startTransition] = useTransition();

  const dirtyKeys = KEYS.filter((k) => JSON.stringify(draft[k]) !== JSON.stringify(saved[k]));
  const dirty = dirtyKeys.includes(tab);
  const schema = SETTINGS_SCHEMAS[tab];

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.kind === 'error' ? 6000 : 2500);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    if (!dirtyKeys.length) return;
    const onLeave = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', onLeave);
    return () => window.removeEventListener('beforeunload', onLeave);
  }, [dirtyKeys.length]);

  const save = () => startTransition(async () => {
    const res = await saveSetting(tab, draft[tab]);
    if (!res.ok) return setToast({ kind: 'error', text: res.error });
    setSaved((s) => ({ ...s, [tab]: res.value }));
    setDraft((d) => ({ ...d, [tab]: res.value }));
    setToast({ kind: 'ok', text: `${schema.label} saved — the website is updated.` });
  });

  return (
    <div className="adm-page">
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Website</p>
          <h1>Site <span className="serif">settings</span></h1>
          <p className="adm-muted">Details used on every page: logo, phone, address, menu, footer and Google info.</p>
        </div>
        <a href="/" target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn-ghost">View website ↗</a>
      </header>

      <div className="adm-tabs" role="tablist">
        {KEYS.map((k) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'is-on' : ''} onClick={() => setTab(k)}>
            {SETTINGS_SCHEMAS[k].label}{dirtyKeys.includes(k) && <span> ●</span>}
          </button>
        ))}
      </div>

      <form className="adm-card adm-settings-form" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <div>
          <h2>{schema.label}</h2>
          <p className="adm-muted">{schema.description}</p>
        </div>
        <SchemaForm fields={schema.fields} value={draft[tab] || {}} onChange={(v) => setDraft((d) => ({ ...d, [tab]: v }))} />
        <div className="adm-savebar adm-savebar-inline">
          <span className="adm-muted">{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" disabled={!dirty || pending} onClick={() => setDraft((d) => ({ ...d, [tab]: saved[tab] }))}>Discard</button>
          <button type="submit" className="adm-btn adm-btn-primary" disabled={!dirty || pending}>{pending ? 'Saving…' : `Save ${schema.label.toLowerCase()}`}</button>
        </div>
      </form>

      {toast && <div key={toast.text} className={`adm-toast ${toast.kind === 'error' ? 'is-error' : ''}`} role="status">{toast.text}</div>}
    </div>
  );
}
