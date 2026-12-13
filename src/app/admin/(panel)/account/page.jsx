import { requireUser, ROLES } from '../../../../lib/auth';
import AccountForm from './AccountForm';

export const metadata = { title: 'My account' };

export default async function AccountPage() {
  const me = await requireUser('editor');
  return (
    <div className="adm-page" style={{ maxWidth: 720 }}>
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">My account</p>
          <h1>{me.name}</h1>
          <p className="adm-muted">{me.email} · {ROLES[me.role]?.label}</p>
        </div>
      </header>
      <AccountForm name={me.name} />
    </div>
  );
}
