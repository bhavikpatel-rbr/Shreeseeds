import { PrismaClient } from '@prisma/client';

// One Prisma client per server process (dev hot-reload would otherwise open many).
const globalForPrisma = globalThis;

// On Vercel the Neon integration may only provide POSTGRES_* names.
const url = process.env.DATABASE_URL || process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL;

export const prisma = globalForPrisma.__prisma ?? new PrismaClient(url ? { datasourceUrl: url } : undefined);

if (process.env.NODE_ENV !== 'production') globalForPrisma.__prisma = prisma;
