'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const kb = (n) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

/**
 * Photo library. `mode="pick"` is the compact chooser used inside forms
 * (click a photo to use it); `mode="manage"` is the full Media page.
 */
export default function MediaLibrary({ mode = 'pick', selected, onPick, canDelete = false }) {
  const [items, setItems] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [drag, setDrag] = useState(false);
  const input = useRef(null);

  const load = useCallback(async () => {
    const res = await fetch('/admin/api/media', { cache: 'no-store' }).then((r) => r.json()).catch(() => null);
    if (!res?.ok) return setMessage({ kind: 'error', text: res?.error || 'Could not load photos.' });
    setItems([...res.uploads, ...res.builtIn]);
  }, []);
  useEffect(() => { load(); }, [load]);

  const upload = async (fileList) => {
    const files = [...(fileList || [])];
    if (!files.length) return;
    setBusy(true);
    setMessage(null);
    const body = new FormData();
    files.forEach((f) => body.append('files', f));
    const res = await fetch('/admin/api/media', { method: 'POST', body }).then((r) => r.json()).catch(() => ({ error: 'Upload failed. Check your connection.' }));
    setBusy(false);
    if (input.current) input.current.value = '';
    if (res.saved?.length) {
      setMessage({ kind: res.errors?.length ? 'error' : 'ok', text: `${res.saved.length} photo${res.saved.length > 1 ? 's' : ''} uploaded.${res.errors?.length ? ` Skipped: ${res.errors.join(' ')}` : ''}` });
      await load();
      if (mode === 'pick' && res.saved.length === 1) onPick?.(res.saved[0].url);
    } else {
      setMessage({ kind: 'error', text: res.error || 'Upload failed.' });
    }
  };

  const remove = async (item) => {
    let url = `/admin/api/media?name=${encodeURIComponent(item.name)}`;
    if (item.usedIn?.length) {
      if (!window.confirm(`This photo is used in:\n• ${item.usedIn.join('\n• ')}\n\nDelete it anyway? Those places will show no image.`)) return;
      url += '&force=1';
    } else if (!window.confirm(`Delete ${item.name}? This cannot be undone.`)) return;
    const res = await fetch(url, { method: 'DELETE' }).then((r) => r.json()).catch(() => ({}));
    if (!res.ok) return setMessage({ kind: 'error', text: res.error || 'Could not delete.' });
    setMessage({ kind: 'ok', text: 'Photo deleted.' });
    load();
  };

  const copy = async (url) => {
    await navigator.clipboard?.writeText(url).catch(() => {});
    setMessage({ kind: 'ok', text: `Copied ${url}` });
  };

  return (
    <div
      className={`adm-media ${mode === 'manage' ? 'is-manage' : 'is-pick'} ${drag ? 'is-drag' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}
    >
      <div className="adm-media-upload">
        <button type="button" className="adm-btn adm-btn-primary adm-btn-sm" onClick={() => input.current?.click()} disabled={busy}>
          {busy ? 'Uploading…' : '⬆ Upload photos'}
        </button>
        <span className="adm-help">or drag &amp; drop · PNG, JPG, WebP, GIF, AVIF · max 5 MB</span>
        <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" multiple hidden onChange={(e) => upload(e.target.files)} />
      </div>
      {message && <p className={message.kind === 'error' ? 'adm-error' : 'adm-success'} role="status">{message.text}</p>}

      {!items ? (
        <p className="adm-muted">Loading photos…</p>
      ) : (
        <div className="adm-media-grid">
          {items.map((item) => (
            <figure key={item.url} className={`adm-media-item ${selected === item.url ? 'is-on' : ''}`}>
              <button type="button" className="adm-media-thumb" onClick={() => (mode === 'pick' ? onPick?.(item.url) : copy(item.url))} title={mode === 'pick' ? 'Use this photo' : 'Copy address'}>
                <img src={item.url} alt={item.name} loading="lazy" />
              </button>
              {mode === 'manage' && (
                <figcaption>
                  <strong title={item.name}>{item.name}</strong>
                  <span className="adm-help">
                    {item.builtIn ? 'Built-in' : kb(item.size)}
                    {' · '}
                    {item.usedIn?.length ? <span title={item.usedIn.join('\n')}>used in {item.usedIn.length} place{item.usedIn.length > 1 ? 's' : ''}</span> : 'not used'}
                  </span>
                  <span className="adm-media-actions">
                    <button type="button" onClick={() => copy(item.url)}>Copy address</button>
                    {canDelete && !item.builtIn && <button type="button" className="is-danger" onClick={() => remove(item)}>Delete</button>}
                  </span>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
