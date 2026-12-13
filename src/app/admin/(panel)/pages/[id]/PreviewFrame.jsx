'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

const DEVICES = {
  desktop: { width: 1280, label: 'Desktop' },
  mobile: { width: 390, label: 'Mobile' },
};

/**
 * The real website page in an iframe, scaled to fit. The editor talks to it
 * with postMessage (same origin only): `ss:data` swaps a section's content
 * for live preview, `ss:focus` scrolls to / highlights a section. The page
 * answers with `ss:ready` and `ss:edit` (an "Edit" button was clicked).
 */
const PreviewFrame = forwardRef(function PreviewFrame({ src, onEdit, onReady }, ref) {
  const iframe = useRef(null);
  const box = useRef(null);
  const [device, setDevice] = useState('desktop');
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [loading, setLoading] = useState(true);
  const handlers = useRef({ onEdit, onReady });
  handlers.current = { onEdit, onReady };

  const send = (msg) => iframe.current?.contentWindow?.postMessage(msg, window.location.origin);

  useImperativeHandle(ref, () => ({
    send,
    reload() {
      setLoading(true);
      iframe.current?.contentWindow?.location.reload();
    },
    focus(id, { scroll = true } = {}) {
      send({ type: 'ss:focus', id, scroll });
    },
  }));

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || e.source !== iframe.current?.contentWindow) return;
      if (e.data?.type === 'ss:ready') {
        setLoading(false);
        handlers.current.onReady?.();
      }
      if (e.data?.type === 'ss:edit' && typeof e.data.id === 'string') handlers.current.onEdit?.(e.data.id);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { width } = DEVICES[device];
  const scale = size.w ? Math.min(1, (size.w - 2) / width) : 1;
  const height = size.h ? size.h / scale : 800;

  return (
    <section className="adm-preview" aria-label="Live preview">
      <div className="adm-preview-bar">
        <span className="adm-preview-dot" />
        <span className="adm-muted">Live preview{loading ? ' · loading…' : ''}</span>
        <div className="adm-seg" role="group" aria-label="Preview size">
          {Object.entries(DEVICES).map(([key, d]) => (
            <button key={key} type="button" className={device === key ? 'is-on' : ''} onClick={() => setDevice(key)}>{d.label}</button>
          ))}
        </div>
        <a href={src} target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn-ghost adm-btn-sm">Open ↗</a>
      </div>
      <div ref={box} className="adm-preview-box">
        <iframe
          ref={iframe}
          src={src}
          title="Website preview"
          style={{ width, height, transform: `scale(${scale})` }}
          onLoad={() => setLoading(false)}
        />
      </div>
    </section>
  );
});

export default PreviewFrame;
