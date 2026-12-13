'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updateMyAccount } from '../users/actions';

export default function AccountForm({ name: initialName }) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [pw, setPw] = useState({ current: '', next: '', again: '' });
  const [msg, setMsg] = useState(null);
  const [pending, startTransition] = useTransition();

  const saveName = (e) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await updateMyAccount({ name });
      setMsg({ ok: res.ok, text: res.ok ? res.message : res.error, where: 'name' });
      if (res.ok) router.refresh();
    });
  };
  const savePassword = (e) => {
    e.preventDefault();
    if (pw.next !== pw.again) return setMsg({ ok: false, text: 'The two new passwords do not match.', where: 'pw' });
    startTransition(async () => {
      const res = await updateMyAccount({ currentPassword: pw.current, newPassword: pw.next });
      setMsg({ ok: res.ok, text: res.ok ? res.message : res.error, where: 'pw' });
      if (res.ok) setPw({ current: '', next: '', again: '' });
    });
  };
  const show = (where) => msg?.where === where && <p className={msg.ok ? 'adm-success' : 'adm-error'} role="status">{msg.text}</p>;

  return (
    <>
      <form className="adm-card adm-settings-form" onSubmit={saveName}>
        <h2>Name</h2>
        <label className="adm-field">Shown in the admin panel and history<input className="adm-input" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} /></label>
        {show('name')}
        <div><button className="adm-btn adm-btn-primary" disabled={pending || name === initialName}>Save name</button></div>
      </form>

      <form className="adm-card adm-settings-form" onSubmit={savePassword}>
        <h2>Change password</h2>
        <label className="adm-field">Current password<input type="password" className="adm-input" autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} required /></label>
        <label className="adm-field">New password (at least 8 characters)<input type="password" className="adm-input" autoComplete="new-password" minLength={8} maxLength={72} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} required /></label>
        <label className="adm-field">New password again<input type="password" className="adm-input" autoComplete="new-password" value={pw.again} onChange={(e) => setPw({ ...pw, again: e.target.value })} required /></label>
        {show('pw')}
        <div><button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? 'Saving…' : 'Change password'}</button></div>
      </form>
    </>
  );
}
