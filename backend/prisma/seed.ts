import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const existingAdmin = await prisma.user.findFirst({ where: { email: 'admin@trendyads.com' } });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('Admin123!', 10);
    await prisma.user.create({
      data: {
        email: 'admin@trendyads.com',
        password: hashedPassword,
        name: 'System Admin',
        role: Role.ADMIN,
      },
    });
  }

  const existingUser = await prisma.user.findFirst({ where: { email: 'user@trendyads.com' } });
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('User123!', 10);
    await prisma.user.create({
      data: {
        email: 'user@trendyads.com',
        password: hashedPassword,
        name: 'Demo User',
        role: Role.USER,
      },
    });
  }

  console.log('✅ Seed completed');
}

main()
  .catch((error) => {
    console.error('❌ Seed failed', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
