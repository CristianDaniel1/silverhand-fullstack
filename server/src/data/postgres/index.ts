import { PrismaPg } from '@prisma/adapter-pg';
import { POSTGRES_URL } from '../../config/envs.ts';
import { PrismaClient } from '../../generated/prisma/client.ts';

const adapter = new PrismaPg({ connectionString: POSTGRES_URL });

export const prisma = new PrismaClient({ adapter });
