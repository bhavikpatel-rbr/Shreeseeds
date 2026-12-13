'use client';

import { useState } from 'react';
import { ICON_OPTIONS, emptyValue } from '../../../../components/sections/schemas';
import { IconByName } from '../../../../components/Icons';
import MediaLibrary from './MediaLibrary';

// Builds an edit form from a section schema (see components/sections/schemas.js).

const strip = (s) => String(s ?? '').replace(/\*/g, '');

export default function SectionForm({ fields, value, onChange }) {
  return (
    <div className="adm-fields">
      {fields.map((f) => (
        <Field key={f.key} field={f} value={value?.[f.key]} onChange={(v) => onChange({ ...value, [f.key]: v })} />
      ))}
    </div>
  );
}

function Label({ field, children }) {
  return (
    <div className="adm-field">
      <span className="adm-field-label">{field.label}</span>
      {children}
      {field.accent && <small className="adm-help">Tip: put *stars* around a word to show it in green italic.</small>}
    </div>
  );
}

function Field({ field, value, onChange }) {
  switch (field.type) {
    case 'text':
      return (
        <Label field={field}>
          <input className="adm-input" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        </Label>
      );
    case 'textarea':
      return (
        <Label field={field}>
          <textarea className="adm-input" rows={3} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        </Label>
      );
    case 'select':
      return (
        <Label field={field}>
          <select className="adm-input" value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
            {!field.options.some((o) => o.value === value) && <option value={value ?? ''}>{value || '—'}</option>}
            {field.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Label>
      );
    case 'boolean':
      return (
        <label className="adm-check">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} /> {field.label}
        </label>
      );
    case 'link':
      return (
        <Label field={field}>
          <div className="adm-link-pair">
            <input className="adm-input" placeholder="Button text" value={value?.label ?? ''} onChange={(e) => onChange({ ...value, label: e.target.value })} />
            <input className="adm-input" placeholder="/contact or https://…" value={value?.href ?? ''} onChange={(e) => onChange({ ...value, href: e.target.value })} />
          </div>
          <small className="adm-help">Leave the text empty to hide the button.</small>
        </Label>
      );
    case 'image':
      return <ImageField field={field} value={value} onChange={onChange} />;
    case 'icon':
      return (
        <Label field={field}>
          <div className="adm-icon-grid">
            {field.optional && (
              <button type="button" className={!value ? 'is-on' : ''} onClick={() => onChange('')} title="No icon">∅</button>
            )}
            {ICON_OPTIONS.map((name) => (
              <button key={name} type="button" className={value === name ? 'is-on' : ''} onClick={() => onChange(name)} title={name} aria-label={name}>
                <IconByName name={name} size={16} />
              </button>
            ))}
          </div>
        </Label>
      );
    case 'group':
      return (
        <fieldset className="adm-group">
          <legend>{field.label}</legend>
          <SectionForm fields={field.fields} value={value || {}} onChange={onChange} />
        </fieldset>
      );
    case 'stringList':
      return <StringList field={field} value={Array.isArray(value) ? value : []} onChange={onChange} />;
    case 'list':
      return <ObjectList field={field} value={Array.isArray(value) ? value : []} onChange={onChange} />;
    default:
      return null;
  }
}

function ImageField({ field, value, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <Label field={field}>
      <div className="adm-image-field">
        <div className="adm-thumb">{value ? <img src={value} alt="" /> : <span>No image</span>}</div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <input className="adm-input" value={value ?? ''} placeholder="/photo.png or https://…" onChange={(e) => onChange(e.target.value)} />
          <div style={{ display: 'flex', gap: 6 }}>
            <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => setOpen(!open)}>{open ? 'Close library' : 'Choose / upload'}</button>
            {field.optional && value && <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => onChange('')}>Remove</button>}
          </div>
        </div>
      </div>
      {open && (
        <div className="adm-library-pop">
          <MediaLibrary mode="pick" selected={value} onPick={(url) => { onChange(url); setOpen(false); }} />
        </div>
      )}
    </Label>
  );
}

function ListTools({ i, n, onMove, onCopy, onRemove }) {
  return (
    <span className="adm-item-tools">
      <button type="button" onClick={() => onMove(i, -1)} disabled={i === 0} title="Move up" aria-label="Move up">↑</button>
      <button type="button" onClick={() => onMove(i, 1)} disabled={i === n - 1} title="Move down" aria-label="Move down">↓</button>
      {onCopy && <button type="button" onClick={() => onCopy(i)} title="Duplicate" aria-label="Duplicate">⧉</button>}
      <button type="button" className="is-danger" onClick={() => onRemove(i)} title="Remove" aria-label="Remove">✕</button>
    </span>
  );
}

const moved = (arr, i, dir) => {
  const j = i + dir;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

function StringList({ field, value, onChange }) {
  const set = (i, v) => onChange(value.map((x, k) => (k === i ? v : x)));
  return (
    <Label field={field}>
      <div className="adm-string-list">
        {value.map((item, i) => (
          <div key={i} className="adm-string-row">
            {field.multiline
              ? <textarea className="adm-input" rows={2} value={item} onChange={(e) => set(i, e.target.value)} aria-label={`${field.itemLabel || 'Item'} ${i + 1}`} />
              : <input className="adm-input" value={item} onChange={(e) => set(i, e.target.value)} aria-label={`${field.itemLabel || 'Item'} ${i + 1}`} />}
            <ListTools i={i} n={value.length} onMove={(k, d) => onChange(moved(value, k, d))} onRemove={(k) => onChange(value.filter((_, x) => x !== k))} />
          </div>
        ))}
        <button type="button" className="adm-add-item" onClick={() => onChange([...value, ''])}>+ Add {(field.itemLabel || 'item').toLowerCase()}</button>
      </div>
    </Label>
  );
}

function ObjectList({ field, value, onChange }) {
  const [open, setOpen] = useState(() => (value.length <= 2 ? value.map((_, i) => i) : []));
  const toggle = (i) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  const blank = () => Object.fromEntries(field.fields.map((f) => [f.key, emptyValue(f)]));
  const title = (item, i) => {
    const t = field.titleKey ? strip(item?.[field.titleKey]) : strip(Object.values(item || {}).find((v) => typeof v === 'string' && v.trim()));
    return t ? (t.length > 48 ? `${t.slice(0, 48)}…` : t) : `${field.itemLabel || 'Item'} ${i + 1}`;
  };

  return (
    <fieldset className="adm-group">
      <legend>{field.label} <span className="adm-count">{value.length}</span></legend>
      <div className="adm-items">
        {value.map((item, i) => (
          <div key={i} className={`adm-item ${open.includes(i) ? 'is-open' : ''}`}>
            <div className="adm-item-head">
              <button type="button" className="adm-item-toggle" onClick={() => toggle(i)} aria-expanded={open.includes(i)}>
                <span className="adm-caret">▸</span> {title(item, i)}
              </button>
              <ListTools
                i={i}
                n={value.length}
                onMove={(k, d) => { onChange(moved(value, k, d)); setOpen([]); }}
                onCopy={(k) => { const next = [...value]; next.splice(k + 1, 0, structuredClone(value[k])); onChange(next); setOpen([k + 1]); }}
                onRemove={(k) => {
                  if (!window.confirm(`Remove "${title(value[k], k)}"?`)) return;
                  onChange(value.filter((_, x) => x !== k));
                  setOpen([]);
                }}
              />
            </div>
            {open.includes(i) && (
              <div className="adm-item-body">
                <SectionForm fields={field.fields} value={item || {}} onChange={(v) => onChange(value.map((x, k) => (k === i ? v : x)))} />
              </div>
            )}
          </div>
        ))}
      </div>
      <button type="button" className="adm-add-item" onClick={() => { onChange([...value, blank()]); setOpen([value.length]); }}>
        + Add {(field.itemLabel || 'item').toLowerCase()}
      </button>
    </fieldset>
  );
}
