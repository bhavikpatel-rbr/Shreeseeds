import { requireUser, ROLES } from '../../../lib/auth';
import { logoutAction } from '../actions';
import AdminNav from './AdminNav';
import '../admin.css';

export const metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default async function AdminPanelLayout({ children }) {
  const user = await requireUser('editor');

  return (
    <div className="adm-shell">
      <aside className="adm-sidebar">
        <a href="/admin" className="adm-brand">
          <span className="adm-brand-logo"><img src="/shree-seeds-logo.png" alt="" /></span>
          <span>Admin <span className="serif">panel</span></span>
        </a>

        <AdminNav role={user.role} />

        <div className="adm-user">
          <div className="adm-avatar">{user.name.slice(0, 1).toUpperCase()}</div>
          <div className="adm-user-meta">
            <strong>{user.name}</strong>
            <span className={`adm-role adm-role-${user.role}`}>{ROLES[user.role]?.label ?? user.role}</span>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="adm-icon-btn" title="Log out" aria-label="Log out">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>
            </button>
          </form>
        </div>
      </aside>

      <main className="adm-main">{children}</main>
    </div>
  );
}
