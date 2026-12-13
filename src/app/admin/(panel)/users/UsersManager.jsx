'use client';

import { useEffect, useState, useTransition } from 'react';
import { createUser, deleteUser, resetUserPassword, updateUser } from './actions';

const ROLE_INFO = {
  super_admin: { label: 'Super Admin', text: 'Everything, including users and site settings.' },
  admin: { label: 'Admin', text: 'All content: pages, sections, products, history, find & replace.' },
  editor: { label: 'Editor', text: 'Edit text and photos, move / add / hide sections, see inquiries.' },
};
const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

function randomPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

export default function UsersManager({ initial, meId }) {
  const [users, setUsers] = useState(initial);
  const [form, setForm] = useState({ name: '', email: '', role: 'editor', password: '' });
  const [toast, setToast] = useState(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.kind === 'error' ? 6000 : 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const run = (fn, after) => startTransition(async () => {
    const res = await fn();
    if (!res.ok) return setToast({ kind: 'error', text: res.error });
    setUsers(res.users);
    after?.();
    if (res.message) setToast({ kind: 'ok', text: res.message });
  });

  const add = (e) => {
    e.preventDefault();
    run(() => createUser(form), () => setForm({ name: '', email: '', role: 'editor', password: '' }));
  };
  const reset = (u) => {
    const pw = window.prompt(`New password for ${u.name} (at least 8 characters):`, randomPassword());
    if (pw) run(() => resetUserPassword(u.id, pw));
  };
  const remove = (u) => {
    if (window.confirm(`Remove ${u.name} (${u.email})? They will not be able to log in. Their history stays.`)) run(() => deleteUser(u.id));
  };

  return (
    <div className="adm-page">
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Team</p>
          <h1>Users &amp; <span className="serif">roles</span></h1>
          <p className="adm-muted">Give your team their own login. Deactivate someone to block them immediately.</p>
        </div>
      </header>

      <div className="adm-card adm-table-card">
        <table className="adm-table">
          <thead><tr><th>Name</th><th>Role</th><th>Status</th><th>Last login</th><th aria-label="Actions" /></tr></thead>
          <tbody>
            {users.map((u) => {
              const me = u.id === meId;
              return (
                <tr key={u.id}>
                  <td><strong>{u.name}</strong>{me && <span className="adm-pill" style={{ marginLeft: 6 }}>you</span>}<div className="adm-help">{u.email}</div></td>
                  <td>
                    <select className="adm-input adm-input-sm" value={u.role} disabled={pending || me} onChange={(e) => run(() => updateUser(u.id, { role: e.target.value }))} aria-label={`Role of ${u.name}`}>
                      {Object.entries(ROLE_INFO).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}
                    </select>
                  </td>
                  <td>
                    <button type="button" className={`adm-badge ${u.active ? 'is-live' : 'is-deleted'}`} style={{ border: 'none', cursor: me ? 'default' : 'pointer' }} disabled={pending || me}
                      onClick={() => run(() => updateUser(u.id, { active: !u.active }))} title={me ? '' : u.active ? 'Click to deactivate' : 'Click to activate'}>
                      {u.active ? 'Active' : 'Deactivated'}
                    </button>
                  </td>
                  <td className="adm-muted">{u.lastLoginAt ? fmt.format(new Date(u.lastLoginAt)) : 'Never'}</td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {!me && <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => reset(u)} disabled={pending}>Set password</button>}{' '}
                    {!me && <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm adm-text-danger" onClick={() => remove(u)} disabled={pending}>Remove</button>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <form className="adm-card adm-settings-form" onSubmit={add}>
        <div>
          <h2>Add a team member</h2>
          <p className="adm-muted">Share the email and password with them privately (for example in person or on a call). They can change the password under “My account”.</p>
        </div>
        <div className="adm-form-row" style={{ margin: 0 }}>
          <label className="adm-field">Name<input className="adm-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required maxLength={80} /></label>
          <label className="adm-field">Email<input type="email" className="adm-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
        </div>
        <div className="adm-form-row" style={{ margin: 0 }}>
          <label className="adm-field">Role
            <select className="adm-input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {Object.entries(ROLE_INFO).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}
            </select>
            <small className="adm-help">{ROLE_INFO[form.role].text}</small>
          </label>
          <label className="adm-field">Password
            <div style={{ display: 'flex', gap: 6 }}>
              <input className="adm-input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8} maxLength={72} autoComplete="new-password" />
              <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => setForm({ ...form, password: randomPassword() })}>Generate</button>
            </div>
          </label>
        </div>
        <div><button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? 'Adding…' : '+ Add user'}</button></div>
      </form>

      {toast && <div key={toast.text} className={`adm-toast ${toast.kind === 'error' ? 'is-error' : ''}`} role="status">{toast.text}</div>}
    </div>
  );
}
