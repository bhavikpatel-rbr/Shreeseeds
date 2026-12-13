import { notFound } from 'next/navigation';
import { requireUser, hasRole } from '../../../../../lib/auth';
import { prisma } from '../../../../../lib/db';
import PageEditor from './PageEditor';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const page = await prisma.page.findUnique({ where: { id }, select: { title: true } });
  return { title: page ? `Edit: ${page.title}` : 'Page not found' };
}

export default async function EditPage({ params }) {
  const user = await requireUser('editor');
  const { id } = await params;
  const page = await prisma.page.findUnique({
    where: { id },
    include: { sections: { orderBy: { order: 'asc' } } },
  });
  if (!page) notFound();

  const { sections, createdAt, updatedAt, ...meta } = page;
  return (
    <PageEditor
      page={meta}
      initialSections={sections.map(({ createdAt: c, updatedAt: u, ...s }) => s)}
      can={{
        deleteSection: hasRole(user.role, 'admin'),
        pageSettings: hasRole(user.role, 'admin'),
      }}
    />
  );
}
