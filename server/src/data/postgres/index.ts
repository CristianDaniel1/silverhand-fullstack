import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, type Prisma } from '../../generated/prisma/client.ts';

/** The client itself or a transaction client: repositories work with either. */
export type PrismaDb = PrismaClient | Prisma.TransactionClient;

export class PostgresDatabase {
  static createClient(connectionString: string): PrismaClient {
    return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  }
}
