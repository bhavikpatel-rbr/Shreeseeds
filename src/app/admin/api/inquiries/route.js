import { getCurrentUser } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';

export const dynamic = 'force-dynamic';

const COLUMNS = ['createdAt', 'status', 'source', 'name', 'phone', 'email', 'location', 'cropInterest', 'product', 'quantity', 'season', 'message', 'note'];

// Excel-safe CSV cell: quoted, and formula-looking values prefixed so Excel does not run them.
const cell = (v) => {
  let s = v instanceof Date ? v.toISOString().replace('T', ' ').slice(0, 16) : String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

/** Download all inquiries as a CSV file (opens in Excel). */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return new Response('Please log in.', { status: 401 });
  const rows = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } });
  const csv = '\uFEFF' + [COLUMNS.join(','), ...rows.map((r) => COLUMNS.map((c) => cell(r[c])).join(','))].join('\r\n');
  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="shree-seeds-inquiries-${date}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
