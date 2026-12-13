import { requireUser } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import ProductsManager from './ProductsManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Products' };

export default async function ProductsPage() {
  await requireUser('admin');
  const products = await prisma.product.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'asc' }] });
  return <ProductsManager initialProducts={products.map(({ createdAt, updatedAt, ...p }) => p)} />;
}
