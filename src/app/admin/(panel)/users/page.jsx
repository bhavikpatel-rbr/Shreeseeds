import { requireUser } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import UsersManager from './UsersManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Users & Roles' };

export default async function UsersPage() {
  const me = await requireUser('super_admin');
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, active: true, lastLoginAt: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  });
  return (
    <UsersManager
      meId={me.id}
      initial={users.map((u) => ({ ...u, lastLoginAt: u.lastLoginAt?.toISOString() ?? null, createdAt: u.createdAt.toISOString() }))}
    />
  );
}
