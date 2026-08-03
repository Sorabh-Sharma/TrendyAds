import { PrismaClient } from '@prisma/client';

// Standard Prisma client singleton pattern to reuse a single connection pool
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

export default prisma;
