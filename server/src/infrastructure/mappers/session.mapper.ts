import { SessionEntity } from '../../domain/auth/entities/session.entity.ts';
import type { SessionRow } from '../interfaces/prisma-rows.interface.ts';

export class SessionMapper {
  static toEntity(row: SessionRow): SessionEntity {
    return new SessionEntity({
      id: row.id,
      userId: row.userId,
      tokenHash: row.tokenHash,
      expiresAt: row.expiresAt,
      revokedAt: row.revokedAt,
    });
  }
}
