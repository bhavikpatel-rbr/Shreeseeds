'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import {
  SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { SECTION_SCHEMAS, SECTION_GROUPS } from '../../../../../components/sections/schemas';
import {
  addSection, deletePage, deleteSection, duplicateSection, reorderSections, setSectionVisible, updatePage, updateSection,
} from '../actions';
import SectionForm from '../../_components/SchemaForm';
import PreviewFrame from './PreviewFrame';

const sectionName = (s) => s.label || SECTION_SCHEMAS[s.type]?.label || s.type;

const Svg = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const I = {
  grip: 'M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  eyeOff: 'M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',
  plus: 'M12 5v14M5 12h14',
  back: 'M15 18l-6-6 6-6',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z',
  ext: 'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
};

export default function PageEditor({ page: initialPage, initialSections, can }) {
  const router = useRouter();
  const [page, setPage] = useState(initialPage);
  const [sections, setSections] = useState(initialSections);
  const [mode, setMode] = useState('list'); // list | section | settings
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(null); // { label, data } of the open section
  const [dirty, setDirty] = useState(false);
  const [picker, setPicker] = useState(null); // insert position or null
  const [toast, setToast] = useState(null);
  const [pending, startTransition] = useTransition();
  const frame = useRef(null);

  const selected = sections.find((s) => s.id === selectedId) || null;

  const notify = useCallback((text, kind = 'ok') => {
    setToast({ text, kind, at: Date.now() });
  }, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.kind === 'error' ? 6000 : 2500);
    return () => clearTimeout(t);
  }, [toast]);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const onLeave = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', onLeave);
    return () => window.removeEventListener('beforeunload', onLeave);
  }, [dirty]);

  const confirmDiscard = () => !dirty || window.confirm('You have unsaved changes in this section. Discard them?');

  /** Run a server action; on success apply its result, then reload the preview. */
  const run = (fn, onOk, { reload = true, message } = {}) => {
    startTransition(async () => {
      const res = await fn();
      if (!res?.ok) return notify(res?.error || 'Something went wrong.', 'error');
      if (res.sections) setSections(res.sections);
      onOk?.(res);
      if (message) notify(message);
      if (reload) frame.current?.reload();
    });
  };

  const openSection = (id) => {
    if (id !== selectedId && !confirmDiscard()) return;
    const s = sections.find((x) => x.id === id);
    if (!s) return;
    setSelectedId(id);
    setDraft({ label: s.label || '', data: structuredClone(s.data || {}) });
    setDirty(false);
    setMode('section');
    frame.current?.focus(id);
  };

  const closeSection = () => {
    if (!confirmDiscard()) return;
    if (dirty) frame.current?.send({ type: 'ss:data', id: selectedId, data: selected?.data });
    setDirty(false);
    setDraft(null);
    setMode('list');
  };

  const changeDraft = (next) => {
    setDraft(next);
    setDirty(true);
    frame.current?.send({ type: 'ss:data', id: selectedId, data: next.data });
  };

  const save = () => {
    if (!selected || !draft || pending) return;
    run(() => updateSection(selected.id, draft), (res) => {
      setSections((list) => list.map((s) => (s.id === res.section.id ? { ...s, label: res.section.label, data: res.section.data } : s)));
      setDirty(false);
    }, { reload: false, message: 'Saved — the website is updated.' });
  };

  const discard = () => {
    if (!selected) return;
    setDraft({ label: selected.label || '', data: structuredClone(selected.data || {}) });
    setDirty(false);
    frame.current?.send({ type: 'ss:data', id: selected.id, data: selected.data });
  };

  // Ctrl/Cmd + S saves the open section.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (mode === 'section' && dirty) save();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Drag & drop ordering
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const onDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    const before = sections;
    const next = arrayMove(sections, before.findIndex((s) => s.id === active.id), before.findIndex((s) => s.id === over.id));
    setSections(next);
    startTransition(async () => {
      const res = await reorderSections(page.id, next.map((s) => s.id));
      if (!res.ok) { setSections(before); return notify(res.error, 'error'); }
      setSections(res.sections);
      notify('Order saved.');
      frame.current?.reload();
    });
  };
  const move = (id, dir) => {
    const i = sections.findIndex((s) => s.id === id);
    const j = i + dir;
    if (j < 0 || j >= sections.length) return;
    onDragEnd({ active: { id }, over: { id: sections[j].id } });
  };

  const toggleVisible = (s) => run(() => setSectionVisible(s.id, !s.visible), null, { message: s.visible ? 'Section hidden from the website.' : 'Section is visible again.' });
  const duplicate = (s) => run(() => duplicateSection(s.id), null, { message: 'Section duplicated.' });
  const remove = (s) => {
    if (!window.confirm(`Delete the section "${sectionName(s)}"? A copy is kept in the history.`)) return;
    run(() => deleteSection(s.id), () => {
      if (selectedId === s.id) { setMode('list'); setDraft(null); setDirty(false); }
    }, { message: 'Section deleted.' });
  };
  const add = (type) => {
    const position = picker;
    setPicker(null);
    run(() => addSection(page.id, type, position), (res) => {
      // Open the new section straight away.
      const s = res.sections.find((x) => x.id === res.id);
      setSelectedId(s.id);
      setDraft({ label: s.label || '', data: structuredClone(s.data) });
      setDirty(false);
      setMode('section');
      setTimeout(() => frame.current?.focus(s.id), 900);
    }, { message: 'Section added — edit its content now.' });
  };

  const previewPath = `/admin/preview/${page.slug}`;

  return (
    <div className="adm-editor">
      <aside className="adm-editor-panel">
        {mode === 'list' && (
          <>
            <div className="adm-editor-head">
              <Link href="/admin/pages" className="adm-back"><Svg d={I.back} /> All pages</Link>
              <div className="adm-editor-title">
                <h1>{page.title}</h1>
                {page.published ? <span className="adm-badge is-live">Live</span> : <span className="adm-badge is-draft">Draft</span>}
              </div>
              <div className="adm-editor-actions">
                <a href={`/${page.slug}`} target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn-ghost adm-btn-sm"><Svg d={I.ext} size={14} /> /{page.slug}</a>
                {can.pageSettings && (
                  <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => setMode('settings')}><Svg d={I.gear} size={14} /> Page settings</button>
                )}
              </div>
            </div>

            <p className="adm-muted adm-hint">Click a section to edit it. Drag <Svg d={I.grip} size={12} /> to move it up or down.</p>

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
              <SortableContext items={sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                <ol className="adm-sections">
                  {sections.map((s, i) => (
                    <SectionRow
                      key={s.id}
                      section={s}
                      index={i}
                      last={i === sections.length - 1}
                      can={can}
                      disabled={pending}
                      onOpen={() => openSection(s.id)}
                      onToggle={() => toggleVisible(s)}
                      onDuplicate={() => duplicate(s)}
                      onDelete={() => remove(s)}
                      onAddBelow={() => setPicker(i + 1)}
                      onMove={(dir) => move(s.id, dir)}
                      onHover={() => frame.current?.focus(s.id, { scroll: false })}
                    />
                  ))}
                </ol>
              </SortableContext>
            </DndContext>

            <button type="button" className="adm-add-section" onClick={() => setPicker(sections.length)} disabled={pending}>
              <Svg d={I.plus} /> Add section
            </button>
          </>
        )}

        {mode === 'section' && selected && draft && (
          <div className="adm-section-edit">
            <div className="adm-editor-head">
              <button type="button" className="adm-back" onClick={closeSection}><Svg d={I.back} /> {page.title} sections</button>
              <p className="adm-eyebrow" style={{ margin: '8px 0 0' }}>{SECTION_SCHEMAS[selected.type]?.label || selected.type}</p>
              <input
                className="adm-input adm-title-input"
                value={draft.label}
                onChange={(e) => changeDraft({ ...draft, label: e.target.value })}
                placeholder="Name of this section (only shown in the admin)"
                aria-label="Section name"
              />
              {can.deleteSection && <Link href={`/admin/history?type=section&id=${selected.id}`} className="adm-help" style={{ display: 'inline-block', marginTop: 6 }}>↺ Older versions of this section</Link>}
              {!selected.visible && <p className="adm-warn">This section is hidden on the website. Show it from the section list.</p>}
            </div>

            <div className="adm-form-scroll">
              {SECTION_SCHEMAS[selected.type]
                ? <SectionForm fields={SECTION_SCHEMAS[selected.type].fields} value={draft.data} onChange={(data) => changeDraft({ ...draft, data })} />
                : <p className="adm-error">This section type ({selected.type}) has no editor.</p>}
            </div>

            <div className="adm-savebar">
              <span className="adm-muted">{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
              <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={discard} disabled={!dirty || pending}>Discard</button>
              <button type="button" className="adm-btn adm-btn-primary" onClick={save} disabled={!dirty || pending} title="Ctrl + S">
                {pending ? 'Saving…' : 'Save'}
              </button>
            </div>
          </div>
        )}

        {mode === 'settings' && (
          <PageSettings
            page={page}
            pending={pending}
            onBack={() => setMode('list')}
            onSave={(input) => run(() => updatePage(page.id, input), (res) => {
              setPage(res.page);
              router.refresh();
            }, { message: 'Page settings saved.' })}
            onDelete={() => {
              if (!window.confirm(`Delete the page "${page.title}" and all its sections? A copy is kept in the history.`)) return;
              startTransition(async () => {
                const res = await deletePage(page.id);
                if (!res.ok) return notify(res.error, 'error');
                router.push('/admin/pages');
              });
            }}
          />
        )}
      </aside>

      <PreviewFrame
        ref={frame}
        src={previewPath}
        onEdit={(id) => openSection(id)}
        onReady={() => {
          if (mode === 'section' && draft && dirty) frame.current?.send({ type: 'ss:data', id: selectedId, data: draft.data });
          if (selectedId && mode === 'section') frame.current?.focus(selectedId, { scroll: false });
        }}
      />

      {picker !== null && <SectionPicker onPick={add} onClose={() => setPicker(null)} />}

      {toast && (
        <div key={toast.at} className={`adm-toast ${toast.kind === 'error' ? 'is-error' : ''}`} role={toast.kind === 'error' ? 'alert' : 'status'}>
          {toast.text}
        </div>
      )}
    </div>
  );
}

function SectionRow({ section: s, index, last, can, disabled, onOpen, onToggle, onDuplicate, onDelete, onAddBelow, onMove, onHover }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: s.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  const schema = SECTION_SCHEMAS[s.type];

  return (
    <li ref={setNodeRef} style={style} className={`adm-section-row ${isDragging ? 'is-dragging' : ''} ${s.visible ? '' : 'is-hidden'}`} onMouseEnter={onHover}>
      <button type="button" className="adm-grip" aria-label={`Drag to move ${sectionName(s)}`} {...attributes} {...listeners}>
        <Svg d={I.grip} />
      </button>
      <button type="button" className="adm-section-main" onClick={onOpen}>
        <span className="adm-section-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="adm-section-text">
          <strong>{sectionName(s)}</strong>
          <small>{schema?.label || s.type}{s.visible ? '' : ' · hidden'}</small>
        </span>
      </button>
      <div className="adm-row-tools">
        <button type="button" title="Move up" aria-label="Move up" onClick={() => onMove(-1)} disabled={disabled || index === 0}>↑</button>
        <button type="button" title="Move down" aria-label="Move down" onClick={() => onMove(1)} disabled={disabled || last}>↓</button>
        <button type="button" title={s.visible ? 'Hide on website' : 'Show on website'} aria-label={s.visible ? 'Hide' : 'Show'} onClick={onToggle} disabled={disabled}>
          <Svg d={s.visible ? I.eye : I.eyeOff} size={15} />
        </button>
        <button type="button" title="Duplicate" aria-label="Duplicate" onClick={onDuplicate} disabled={disabled}><Svg d={I.copy} size={15} /></button>
        <button type="button" title="Add a section below" aria-label="Add section below" onClick={onAddBelow} disabled={disabled}><Svg d={I.plus} size={15} /></button>
        {can.deleteSection && (
          <button type="button" title="Delete" aria-label="Delete" className="is-danger" onClick={onDelete} disabled={disabled}><Svg d={I.trash} size={15} /></button>
        )}
      </div>
    </li>
  );
}

function SectionPicker({ onPick, onClose }) {
  const groups = useMemo(
    () => SECTION_GROUPS.map((g) => ({ g, items: Object.entries(SECTION_SCHEMAS).filter(([, s]) => s.group === g) })),
    [],
  );
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="adm-modal-backdrop" onClick={onClose}>
      <div className="adm-modal" role="dialog" aria-modal="true" aria-label="Add a section" onClick={(e) => e.stopPropagation()}>
        <div className="adm-modal-head">
          <h2>Add a section</h2>
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={onClose}>Close</button>
        </div>
        {groups.map(({ g, items }) => (
          <div key={g} className="adm-picker-group">
            <p className="adm-eyebrow">{g}</p>
            <div className="adm-picker-grid">
              {items.map(([type, s]) => (
                <button key={type} type="button" className="adm-picker-item" onClick={() => onPick(type)}>
                  <strong>{s.label}</strong>
                  <span>{s.description}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PageSettings({ page, pending, onBack, onSave, onDelete }) {
  const [form, setForm] = useState({
    title: page.title, slug: page.slug, seoTitle: page.seoTitle || '', seoDescription: page.seoDescription || '', published: page.published,
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const isHome = page.slug === '';

  return (
    <form className="adm-section-edit" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
      <div className="adm-editor-head">
        <button type="button" className="adm-back" onClick={onBack}><Svg d={I.back} /> {page.title} sections</button>
        <h1 style={{ fontSize: '1.4rem', marginTop: 8 }}>Page settings</h1>
      </div>
      <div className="adm-form-scroll">
        <label className="adm-field">Page title (admin and menu)<input className="adm-input" value={form.title} onChange={set('title')} required maxLength={120} /></label>
        {!isHome && (
          <label className="adm-field">Web address
            <div className="adm-prefix-input"><span>/</span><input className="adm-input" value={form.slug} onChange={set('slug')} required maxLength={80} /></div>
            <small className="adm-help">Changing this breaks old links to the page — update the menu in Site Settings too.</small>
          </label>
        )}
        <label className="adm-field">Browser tab / Google title<input className="adm-input" value={form.seoTitle} onChange={set('seoTitle')} maxLength={120} />
          <small className="adm-help">{isHome ? 'Shown exactly as written.' : '“| Shree Seeds Tech” is added after it automatically.'}</small>
        </label>
        <label className="adm-field">Google description<textarea className="adm-input" rows={4} value={form.seoDescription} onChange={set('seoDescription')} maxLength={320} />
          <small className="adm-help">{form.seoDescription.length}/160 recommended characters.</small>
        </label>
        {isHome ? (
          <p className="adm-muted">The home page is always live.</p>
        ) : (
          <label className="adm-check"><input type="checkbox" checked={form.published} onChange={set('published')} /> Live — visible to visitors</label>
        )}
        {!isHome && (
          <div className="adm-danger-zone">
            <strong>Delete this page</strong>
            <p className="adm-muted">Removes the page and all its sections from the website.</p>
            <button type="button" className="adm-btn adm-btn-danger adm-btn-sm" onClick={onDelete} disabled={pending}>Delete page</button>
          </div>
        )}
      </div>
      <div className="adm-savebar">
        <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>{pending ? 'Saving…' : 'Save settings'}</button>
      </div>
    </form>
  );
}
