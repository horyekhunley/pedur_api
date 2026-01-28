import { PrismaClient } from './generated/prisma'

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['warn', 'error'],
});

const connectDB = async () => { 
  try {
    await prisma.$connect();
    console.log('Database connected via Prisma');
  } catch (error) { 
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

const disconnectDB = async () => { 
  await prisma.$disconnect();
}

export { prisma, connectDB, disconnectDB }