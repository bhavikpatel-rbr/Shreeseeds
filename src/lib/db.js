import { PrismaClient } from '@prisma/client';

// One Prisma client per server process (dev hot-reload would otherwise open many).
const globalForPrisma = globalThis;

export const prisma = globalForPrisma.__prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.__prisma = prisma;
