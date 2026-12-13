import { redirect } from 'next/navigation';
import { getCurrentUser } from '../../../lib/auth';
import LoginForm from './LoginForm';
import '../admin.css';

export const metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }) {
  if (await getCurrentUser()) redirect('/admin');
  const { next } = await searchParams;

  return (
    <div className="adm-login">
      <div className="adm-login-card">
        <div className="adm-login-logo">
          <img src="/shree-seeds-logo.png" alt="Shree Seeds Tech" />
        </div>
        <h1>Admin <span className="serif">panel</span></h1>
        <p className="adm-muted">Sign in to manage the Shree Seeds website.</p>
        <LoginForm next={typeof next === 'string' ? next : ''} />
      </div>
      <p className="adm-login-foot">
        <a href="/">← Back to website</a>
      </p>
    </div>
  );
}
