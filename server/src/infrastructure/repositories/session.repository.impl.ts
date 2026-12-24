import type { SessionEntity } from '../../domain/auth/entities/session.entity.ts';
import type { NewSession } from '../../domain/auth/interfaces/new-session.interface.ts';
import type { SessionRepository } from '../../domain/auth/repositories/session.repository.ts';
import type { PrismaDb } from '../../data/postgres/index.ts';
import { SessionMapper } from '../mappers/session.mapper.ts';

export class SessionRepositoryImpl implements SessionRepository {
  constructor(private readonly db: PrismaDb) {}

  async create(session: NewSession): Promise<SessionEntity> {
    const row = await this.db.session.create({ data: session });
    return SessionMapper.toEntity(row);
  }

  async findByTokenHash(tokenHash: string): Promise<SessionEntity | null> {
    const row = await this.db.session.findUnique({ where: { tokenHash } });
    return row && SessionMapper.toEntity(row);
  }

  async revoke(id: string, at: Date): Promise<boolean> {
    const { count } = await this.db.session.updateMany({
      where: { id, revokedAt: null },
      data: { revokedAt: at },
    });
    return count === 1;
  }

  async revokeAllForUser(userId: string, at: Date): Promise<void> {
    await this.db.session.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: at },
    });
  }
}
