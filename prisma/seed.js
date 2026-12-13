// Seeds the database with the Super Admin account and the current site content.
//
//   npm run db:seed            -> creates what is missing, never overwrites edits
//   npm run db:seed -- --reset -> replaces ALL pages, sections, products and settings
//                                 with the defaults (users and inquiries are kept)
//
// Super Admin credentials come from .env.local (SUPERADMIN_EMAIL / _NAME / _PASSWORD).

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { DEFAULT_SETTINGS, DEFAULT_PAGES } from '../src/content/defaults.js';
import { DEFAULT_PRODUCTS } from '../src/content/products.js';

const prisma = new PrismaClient();
const reset = process.argv.includes('--reset');

async function seedSuperAdmin() {
  const email = process.env.SUPERADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SUPERADMIN_PASSWORD;
  const name = process.env.SUPERADMIN_NAME || 'Super Admin';
  if (!email || !password) {
    throw new Error('Set SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD in .env.local before seeding.');
  }
  if (password.length < 10) throw new Error('SUPERADMIN_PASSWORD must be at least 10 characters.');

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    // Never reset an existing password from the seed; only make sure the role is right.
    if (existing.role !== 'super_admin' || !existing.active) {
      await prisma.user.update({ where: { email }, data: { role: 'super_admin', active: true } });
    }
    console.log(`• Super Admin already exists: ${email}`);
    return;
  }
  await prisma.user.create({
    data: { email, name, role: 'super_admin', passwordHash: await bcrypt.hash(password, 12) },
  });
  console.log(`✓ Super Admin created: ${email}`);
}

async function seedSettings() {
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    const exists = await prisma.setting.findUnique({ where: { key } });
    if (exists && !reset) continue;
    await prisma.setting.upsert({ where: { key }, create: { key, value }, update: { value } });
  }
  console.log(`✓ Settings: ${Object.keys(DEFAULT_SETTINGS).join(', ')}`);
}

async function seedPages() {
  if (reset) await prisma.page.deleteMany(); // cascades to sections
  let created = 0;
  for (const [pageIndex, page] of DEFAULT_PAGES.entries()) {
    const exists = await prisma.page.findUnique({ where: { slug: page.slug } });
    if (exists) continue;
    await prisma.page.create({
      data: {
        slug: page.slug,
        title: page.title,
        seoTitle: page.seoTitle,
        seoDescription: page.seoDescription,
        order: pageIndex,
        sections: {
          create: page.sections.map((s, i) => ({
            type: s.type,
            label: s.label ?? null,
            order: i,
            data: s.data,
          })),
        },
      },
    });
    created++;
  }
  console.log(`✓ Pages: ${created} created, ${DEFAULT_PAGES.length - created} already present`);
}

async function seedProducts() {
  if (reset) await prisma.product.deleteMany();
  let created = 0;
  for (const [i, { id, ...p }] of DEFAULT_PRODUCTS.entries()) {
    const exists = await prisma.product.findUnique({ where: { slug: id } });
    if (exists) continue;
    await prisma.product.create({ data: { ...p, slug: id, order: i } });
    created++;
  }
  console.log(`✓ Products: ${created} created, ${DEFAULT_PRODUCTS.length - created} already present`);
}

async function main() {
  if (reset) console.log('⚠ --reset: replacing pages, sections, products and settings with defaults');
  await seedSuperAdmin();
  await seedSettings();
  await seedPages();
  await seedProducts();
}

main()
  .catch((e) => {
    console.error('Seed failed:', e.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
