import Link from 'next/link';
import { requireUser, hasRole } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import { SECTION_SCHEMAS, SETTINGS_SCHEMAS } from '../../../../components/sections/schemas';
import RestoreButton from './RestoreButton';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'History' };

const ENTITY_LABEL = { section: 'Section', page: 'Page', product: 'Product', setting: 'Settings', media: 'Photo', inquiry: 'Inquiry' };
const FILTERS = ['all', 'section', 'page', 'product', 'setting', 'media', 'inquiry'];
const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

/** Short readable texts from an old version, for the preview line. */
function texts(value, out = []) {
  if (out.length >= 6) return out;
  if (typeof value === 'string') {
    const t = value.replace(/\*/g, '').trim();
    if (t && !t.startsWith('/') && !/^c[a-z0-9]{20,}$/.test(t) && !/^\d{4}-\d\d-\d\dT/.test(t)) out.push(t.length > 70 ? `${t.slice(0, 70)}…` : t);
  } else if (value && typeof value === 'object') {
    for (const v of Object.values(value)) texts(v, out);
  }
  return out;
}

export default async function HistoryPage({ searchParams }) {
  const user = await requireUser('admin');
  const { type = 'all', id } = await searchParams;
  const where = {};
  if (FILTERS.includes(type) && type !== 'all') where.entity = type;
  if (id) where.entityId = String(id);

  const [revisions, sections, pages, products] = await Promise.all([
    prisma.revision.findMany({ where, orderBy: { createdAt: 'desc' }, take: 300, include: { user: { select: { name: true } } } }),
    prisma.section.findMany({ select: { id: true, label: true, type: true, page: { select: { id: true, title: true } } } }),
    prisma.page.findMany({ select: { id: true, title: true } }),
    prisma.product.findMany({ select: { id: true, name: true } }),
  ]);
  const sectionMap = new Map(sections.map((s) => [s.id, s]));
  const pageMap = new Map(pages.map((p) => [p.id, p]));
  const productMap = new Map(products.map((p) => [p.id, p]));

  const describe = (r) => {
    const d = r.data || {};
    const action = d.deleted ? 'Deleted' : d.created ? 'Created' : d.restoredFrom ? 'Before restore' : d.replace ? 'Before replace' : r.entity === 'media' ? 'Uploaded' : 'Before edit';
    let name = r.entityId;
    let link = null;
    if (r.entity === 'section') {
      const s = sectionMap.get(r.entityId);
      name = `${d.label || s?.label || SECTION_SCHEMAS[d.type || s?.type]?.label || 'Section'}${s ? ` · ${s.page.title}` : ''}`;
      if (s) link = `/admin/pages/${s.page.id}`;
    } else if (r.entity === 'page') {
      name = d.title || pageMap.get(r.entityId)?.title || 'Page';
      if (pageMap.has(r.entityId)) link = `/admin/pages/${r.entityId}`;
    } else if (r.entity === 'product') {
      name = d.name || productMap.get(r.entityId)?.name || 'Product';
      link = '/admin/products';
    } else if (r.entity === 'setting') {
      name = SETTINGS_SCHEMAS[r.entityId]?.label || r.entityId;
      link = '/admin/settings';
    } else if (r.entity === 'media') {
      name = d.files ? d.files.join(', ') : r.entityId;
      if (d.deleted) link = null;
    } else if (r.entity === 'inquiry') {
      name = d.name || 'Inquiry';
    }
    const restorable = r.entity !== 'media' && !d.created && (r.entity !== 'inquiry' || d.deleted) && (r.entity !== 'setting' || hasRole(user.role, 'super_admin'));
    return { action, name, link, restorable, preview: texts(d.data ?? d).join(' · ') };
  };

  return (
    <div className="adm-page">
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Safety net</p>
          <h1>Version <span className="serif">history</span></h1>
          <p className="adm-muted">Every save keeps the version it replaced. Restore brings that version back (and keeps the current one in history too).</p>
        </div>
      </header>

      <div className="adm-tabs">
        {FILTERS.map((f) => (
          <Link key={f} href={f === 'all' ? '/admin/history' : `/admin/history?type=${f}`} className={type === f && !id ? 'is-on adm-tab-link' : 'adm-tab-link'}>
            {f === 'all' ? 'All' : ENTITY_LABEL[f]}
          </Link>
        ))}
        {id && <Link href="/admin/history" className="adm-tab-link is-on">This item only ✕</Link>}
      </div>

      <div className="adm-card adm-table-card">
        {!revisions.length ? (
          <p className="adm-muted" style={{ padding: 22 }}>No history yet. Changes made in the admin panel will appear here.</p>
        ) : (
          <table className="adm-table">
            <thead><tr><th>When</th><th>What</th><th>Change</th><th>By</th><th aria-label="Actions" /></tr></thead>
            <tbody>
              {revisions.map((r) => {
                const info = describe(r);
                return (
                  <tr key={r.id}>
                    <td className="adm-muted" style={{ whiteSpace: 'nowrap' }}>{fmt.format(r.createdAt)}</td>
                    <td>
                      <span className="adm-pill">{ENTITY_LABEL[r.entity] || r.entity}</span>{' '}
                      {info.link ? <Link href={info.link} className="adm-strong-link">{info.name}</Link> : <strong>{info.name}</strong>}
                      {info.preview && <div className="adm-help adm-history-preview">{info.preview}</div>}
                    </td>
                    <td><span className={`adm-badge ${info.action === 'Deleted' ? 'is-deleted' : 'is-draft'}`}>{info.action}</span></td>
                    <td className="adm-muted">{r.user?.name || 'System'}</td>
                    <td style={{ textAlign: 'right' }}>{info.restorable && <RestoreButton id={r.id} deleted={info.action === 'Deleted'} />}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
