import { requireUser, ROLES } from '../../../lib/auth';
import { prisma } from '../../../lib/db';
import { refreshSiteAction } from '../actions';

export const dynamic = 'force-dynamic';

const PHASES = [
  { n: 1, title: 'Foundation', text: 'Database, login, Super Admin account, current content stored in the database', done: true },
  { n: 2, title: 'Dynamic website', text: 'Public pages read every text, image and section from the database', done: true },
  { n: 3, title: 'Page & section editor', text: 'Edit any text, add / reorder / hide sections, live preview', done: true },
  { n: 4, title: 'Products, media & settings', text: 'Catalog editing, photo uploads, phone / address / logo / menu / SEO', done: true },
  { n: 5, title: 'Inquiries inbox', text: 'Contact and price-request forms saved here with status, notes and Excel export', done: true },
  { n: 6, title: 'Power tools', text: 'Live preview editing, find & replace, version history with restore', done: true },
  { n: 7, title: 'Users, roles & go-live', text: 'Team logins with roles, my account, production build and deploy guide', done: true },
];

export default async function Dashboard({ searchParams }) {
  const user = await requireUser('editor');
  const { denied, refreshed } = await searchParams;

  const [pages, sections, products, inquiries, newInquiries, users] = await Promise.all([
    prisma.page.findMany({ orderBy: { order: 'asc' }, include: { _count: { select: { sections: true } } } }),
    prisma.section.count(),
    prisma.product.count(),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: 'new' } }),
    prisma.user.count(),
  ]);

  const stats = [
    { label: 'Pages', value: pages.length },
    { label: 'Sections', value: sections },
    { label: 'Products', value: products },
    { label: 'Inquiries', value: inquiries, note: newInquiries ? `${newInquiries} new` : null },
    { label: 'Admin users', value: users },
  ];

  return (
    <div className="adm-page">
      {denied && <p className="adm-error" role="alert">You don't have permission to open that page.</p>}
      {refreshed && <p className="adm-success" role="status">Website refreshed — visitors now see the latest content.</p>}

      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Dashboard</p>
          <h1>Namaste, <span className="serif">{user.name}</span></h1>
          <p className="adm-muted">
            Signed in as {user.email} · {ROLES[user.role]?.label}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <form action={refreshSiteAction}>
            <button type="submit" className="adm-btn adm-btn-ghost" title="Show the latest database content on the website">↻ Refresh website</button>
          </form>
          <a href="/" target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn-primary">View website ↗</a>
        </div>
      </header>

      <section className="adm-stats">
        {stats.map((s) => (
          <div key={s.label} className="adm-card adm-stat">
            <span className="adm-stat-value">{s.value}</span>
            <span className="adm-muted">{s.label}</span>
            {s.note && <span className="adm-pill">{s.note}</span>}
          </div>
        ))}
      </section>

      <div className="adm-grid-2">
        <section className="adm-card">
          <h2>Website pages</h2>
          <p className="adm-muted" style={{ marginBottom: 16 }}>The website is built live from these pages and sections in the database.</p>
          <ul className="adm-list">
            {pages.map((p) => (
              <li key={p.id}>
                <div>
                  <strong>{p.title}</strong>
                  <span className="adm-muted"> /{p.slug}</span>
                </div>
                <span className="adm-pill">{p._count.sections} sections</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="adm-card">
          <h2>Build roadmap</h2>
          <ol className="adm-roadmap">
            {PHASES.map((p) => (
              <li key={p.n} className={p.done ? 'is-done' : ''}>
                <span className="adm-roadmap-num">{p.done ? '✓' : p.n}</span>
                <div>
                  <strong>{p.title}</strong>
                  <p className="adm-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
