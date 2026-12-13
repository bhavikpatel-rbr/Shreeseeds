import { requireUser, hasRole } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import InquiriesInbox from './InquiriesInbox';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Inquiries' };

export default async function InquiriesPage() {
  const user = await requireUser('editor');
  const rows = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 1000 });
  const inquiries = rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString() }));
  return <InquiriesInbox initial={inquiries} canDelete={hasRole(user.role, 'admin')} />;
}
