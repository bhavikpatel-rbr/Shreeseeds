'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createPage } from './actions';

const toSlug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function NewPageForm() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [addToMenu, setAddToMenu] = useState(true);
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();

  const submit = (e) => {
    e.preventDefault();
    setError('');
    startTransition(async () => {
      const res = await createPage({ title, slug: slugTouched ? slug : toSlug(title), addToMenu });
      if (!res.ok) return setError(res.error);
      router.push(`/admin/pages/${res.id}`);
    });
  };

  return (
    <form className="adm-card" onSubmit={submit}>
      <h2>Add a new page</h2>
      <p className="adm-muted">It starts as a draft with a title header. Add sections, then switch it to Live.</p>
      <div className="adm-form-row">
        <label className="adm-field">
          Page title
          <input className="adm-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Dealer Network" required maxLength={120} />
        </label>
        <label className="adm-field">
          Web address
          <div className="adm-prefix-input">
            <span>/</span>
            <input
              className="adm-input"
              value={slugTouched ? slug : toSlug(title)}
              onChange={(e) => { setSlugTouched(true); setSlug(e.target.value); }}
              placeholder="dealer-network"
              maxLength={80}
            />
          </div>
        </label>
      </div>
      <label className="adm-check">
        <input type="checkbox" checked={addToMenu} onChange={(e) => setAddToMenu(e.target.checked)} />
        Add this page to the top menu
      </label>
      {error && <p className="adm-error" role="alert">{error}</p>}
      <div>
        <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>
          {pending ? 'Creating…' : '+ Create page'}
        </button>
      </div>
    </form>
  );
}
