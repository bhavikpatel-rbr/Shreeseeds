'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { restoreRevision } from './actions';

export default function RestoreButton({ id, deleted }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState(null);

  const restore = () => {
    if (!window.confirm(deleted ? 'Bring this deleted item back?' : 'Replace the current version with this older one? The current version stays in history.')) return;
    startTransition(async () => {
      const res = await restoreRevision(id);
      setMsg(res.ok ? { ok: true, text: res.message } : { ok: false, text: res.error });
      if (res.ok) router.refresh();
    });
  };

  return (
    <span className="adm-restore">
      <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={restore} disabled={pending}>
        {pending ? 'Restoring…' : deleted ? '↺ Undelete' : '↺ Restore'}
      </button>
      {msg && <small className={msg.ok ? 'adm-ok-text' : 'adm-text-danger'}>{msg.text}</small>}
    </span>
  );
}
