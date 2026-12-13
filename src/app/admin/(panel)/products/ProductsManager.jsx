'use client';

import { useEffect, useState, useTransition } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import SchemaForm from '../_components/SchemaForm';
import { CATEGORY_LABELS, CATEGORY_OPTIONS, PRODUCT_FIELDS, newProduct } from '../../../../components/sections/schemas';
import { createProduct, deleteProduct, reorderProducts, setProductFlag, updateProduct } from './actions';

const pick = (p) => Object.fromEntries(PRODUCT_FIELDS.map((f) => [f.key, p[f.key]]));

export default function ProductsManager({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts);
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null); // { id|null, data }
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.kind === 'error' ? 6000 : 2500);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    if (!dirty) return;
    const onLeave = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', onLeave);
    return () => window.removeEventListener('beforeunload', onLeave);
  }, [dirty]);

  const run = (fn, onOk, message) => startTransition(async () => {
    const res = await fn();
    if (!res?.ok) return setToast({ kind: 'error', text: res?.error || 'Something went wrong.' });
    if (res.products) setProducts(res.products);
    onOk?.(res);
    if (message) setToast({ kind: 'ok', text: message });
  });

  const okToSwitch = () => !dirty || window.confirm('You have unsaved changes to this product. Discard them?');
  const open = (p) => { if (!okToSwitch()) return; setEditing({ id: p.id, data: pick(p) }); setDirty(false); };
  const openNew = () => {
    if (!okToSwitch()) return;
    const d = newProduct();
    if (filter !== 'all') { d.category = filter; d.categoryLabel = CATEGORY_LABELS[filter]; }
    setEditing({ id: null, data: d });
    setDirty(true);
  };

  const change = (data) => {
    // Keep the card label in step with the category unless it was customised.
    if (data.category !== editing.data.category && editing.data.categoryLabel === CATEGORY_LABELS[editing.data.category]) {
      data = { ...data, categoryLabel: CATEGORY_LABELS[data.category] };
    }
    setEditing({ ...editing, data });
    setDirty(true);
  };

  const save = () => {
    if (!editing) return;
    if (editing.id) {
      run(() => updateProduct(editing.id, editing.data), () => setDirty(false), 'Product saved — the website is updated.');
    } else {
      run(() => createProduct(editing.data), (res) => { setEditing({ ...editing, id: res.id }); setDirty(false); }, 'Product added.');
    }
  };

  const remove = () => {
    const p = products.find((x) => x.id === editing.id);
    if (!p || !window.confirm(`Delete "${p.name}"? A copy is kept in the history.`)) return;
    run(() => deleteProduct(p.id), () => { setEditing(null); setDirty(false); }, 'Product deleted.');
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const onDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    const before = products;
    const next = arrayMove(before, before.findIndex((p) => p.id === active.id), before.findIndex((p) => p.id === over.id));
    setProducts(next);
    startTransition(async () => {
      const res = await reorderProducts(next.map((p) => p.id));
      if (!res.ok) { setProducts(before); return setToast({ kind: 'error', text: res.error }); }
      setProducts(res.products);
      setToast({ kind: 'ok', text: 'Order saved.' });
    });
  };

  const shown = filter === 'all' ? products : products.filter((p) => p.category === filter);
  const counts = Object.fromEntries(CATEGORY_OPTIONS.map((c) => [c.value, products.filter((p) => p.category === c.value).length]));

  return (
    <div className="adm-page adm-page-wide">
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Catalog</p>
          <h1>Seed <span className="serif">products</span></h1>
          <p className="adm-muted">{products.length} products · {products.filter((p) => p.visible).length} on the website · ★ featured</p>
        </div>
        <button type="button" className="adm-btn adm-btn-primary" onClick={openNew}>+ New product</button>
      </header>

      <div className="adm-tabs" role="tablist">
        <button type="button" className={filter === 'all' ? 'is-on' : ''} onClick={() => setFilter('all')}>All <span>{products.length}</span></button>
        {CATEGORY_OPTIONS.map((c) => (
          <button key={c.value} type="button" className={filter === c.value ? 'is-on' : ''} onClick={() => setFilter(c.value)}>{c.label} <span>{counts[c.value]}</span></button>
        ))}
      </div>

      <div className="adm-split">
        <div className="adm-card adm-product-list">
          {filter === 'all' && <p className="adm-help" style={{ padding: '0 4px 8px' }}>Drag ⋮⋮ to change the order on the website.</p>}
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
            <SortableContext items={shown.map((p) => p.id)} strategy={verticalListSortingStrategy}>
              <ul>
                {shown.map((p) => (
                  <ProductRow
                    key={p.id}
                    product={p}
                    active={editing?.id === p.id}
                    draggable={filter === 'all'}
                    disabled={pending}
                    onOpen={() => open(p)}
                    onFlag={(flag) => run(() => setProductFlag(p.id, flag, !p[flag]), (res) => {
                      if (editing?.id === p.id) setEditing((e) => ({ ...e, data: { ...e.data, [flag]: !p[flag] } }));
                    }, flag === 'visible' ? (p.visible ? 'Hidden from the website.' : 'Shown on the website.') : (p.featured ? 'No longer featured.' : 'Marked as featured.'))}
                  />
                ))}
                {!shown.length && <li className="adm-muted" style={{ padding: 16 }}>No products in this category yet.</li>}
              </ul>
            </SortableContext>
          </DndContext>
        </div>

        <div className="adm-card adm-product-edit">
          {!editing ? (
            <div className="adm-empty">
              <p className="adm-eyebrow">Edit</p>
              <p className="adm-muted">Choose a product on the left, or add a new one.</p>
            </div>
          ) : (
            <>
              <div className="adm-product-edit-head">
                <h2>{editing.id ? editing.data.name || 'Untitled' : 'New product'}</h2>
                {!editing.id && <p className="adm-help">New products start hidden. Tick “Show on the website” when ready.</p>}
              </div>
              <SchemaForm fields={PRODUCT_FIELDS} value={editing.data} onChange={change} />
              <div className="adm-savebar adm-savebar-inline">
                <span className="adm-muted">{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
                {editing.id && <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm adm-text-danger" onClick={remove} disabled={pending}>Delete</button>}
                <button type="button" className="adm-btn adm-btn-primary" onClick={save} disabled={!dirty || pending}>{pending ? 'Saving…' : editing.id ? 'Save' : 'Add product'}</button>
              </div>
            </>
          )}
        </div>
      </div>

      {toast && <div key={toast.text} className={`adm-toast ${toast.kind === 'error' ? 'is-error' : ''}`} role="status">{toast.text}</div>}
    </div>
  );
}

function ProductRow({ product: p, active, draggable, disabled, onOpen, onFlag }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: p.id, disabled: !draggable });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`adm-product-row ${active ? 'is-active' : ''} ${p.visible ? '' : 'is-hidden'} ${isDragging ? 'is-dragging' : ''}`}
    >
      {draggable && <button type="button" className="adm-grip" aria-label={`Drag to move ${p.name}`} {...attributes} {...listeners}>⋮⋮</button>}
      <button type="button" className="adm-product-main" onClick={onOpen}>
        <img src={p.image} alt="" />
        <span>
          <strong>{p.name}</strong>
          <small>{CATEGORY_OPTIONS.find((c) => c.value === p.category)?.label}{p.visible ? '' : ' · hidden'}</small>
        </span>
      </button>
      <button type="button" className={`adm-flag ${p.featured ? 'is-on' : ''}`} title={p.featured ? 'Featured — click to remove' : 'Mark as featured'} aria-label="Featured" onClick={() => onFlag('featured')} disabled={disabled}>★</button>
      <button type="button" className={`adm-flag ${p.visible ? 'is-on' : ''}`} title={p.visible ? 'Visible — click to hide' : 'Hidden — click to show'} aria-label="Visible" onClick={() => onFlag('visible')} disabled={disabled}>{p.visible ? '👁' : '—'}</button>
    </li>
  );
}
