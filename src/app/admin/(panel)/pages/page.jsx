import Link from 'next/link';
import { requireUser, hasRole } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import NewPageForm from './NewPageForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Pages & Sections' };

const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default async function PagesList() {
  const user = await requireUser('editor');
  const pages = await prisma.page.findMany({
    orderBy: { order: 'asc' },
    include: { sections: { select: { visible: true, updatedAt: true } } },
  });
  const canCreate = hasRole(user.role, 'admin');

  return (
    <div className="adm-page">
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Website</p>
          <h1>Pages &amp; <span className="serif">sections</span></h1>
          <p className="adm-muted">Open a page to change its text and photos, or to add, move and hide sections.</p>
        </div>
      </header>

      <div className="adm-card adm-table-card">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Page</th>
              <th>Address</th>
              <th>Sections</th>
              <th>Status</th>
              <th>Last change</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {pages.map((p) => {
              const hidden = p.sections.filter((s) => !s.visible).length;
              const last = [p.updatedAt, ...p.sections.map((s) => s.updatedAt)].sort((a, b) => b - a)[0];
              return (
                <tr key={p.id}>
                  <td><Link href={`/admin/pages/${p.id}`} className="adm-strong-link">{p.title}</Link></td>
                  <td><a href={`/${p.slug}`} target="_blank" rel="noopener noreferrer" className="adm-code">/{p.slug}</a></td>
                  <td>{p.sections.length}{hidden ? <span className="adm-muted"> · {hidden} hidden</span> : null}</td>
                  <td>
                    {p.published
                      ? <span className="adm-badge is-live">Live</span>
                      : <span className="adm-badge is-draft">Draft</span>}
                  </td>
                  <td className="adm-muted">{fmt.format(last)}</td>
                  <td style={{ textAlign: 'right' }}>
                    <Link href={`/admin/pages/${p.id}`} className="adm-btn adm-btn-primary adm-btn-sm">Edit</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {canCreate && <NewPageForm />}
    </div>
  );
}
