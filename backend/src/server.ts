import app from './app';
import { env } from './config/env.config';
import prisma from './config/database.config';

const PORT = env.PORT || 5000;

async function startServer() {
  try {
    // Audit database connection state
    await prisma.$connect();
    console.log('✅ Connected to database via Prisma.');

    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT} in ${env.NODE_ENV} mode`);
    });

    // Graceful Shutdown Helpers
    const shutdown = async () => {
      console.log('⏳ Shutting down server gracefully...');
      server.close(async () => {
        await prisma.$disconnect();
        console.log('🛑 Server and Database connections closed successfully.');
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);

  } catch (error) {
    console.error('❌ Failed to launch server:', error);
    process.exit(1);
  }
}

startServer();
