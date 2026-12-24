import type { SessionEntity } from '../entities/session.entity.ts';
import type { NewSession } from '../interfaces/new-session.interface.ts';

export abstract class SessionRepository {
  abstract create(session: NewSession): Promise<SessionEntity>;
  abstract findByTokenHash(tokenHash: string): Promise<SessionEntity | null>;
  /** @returns Whether this call revoked it (false when it was already revoked). */
  abstract revoke(id: string, at: Date): Promise<boolean>;
  abstract revokeAllForUser(userId: string, at: Date): Promise<void>;
}
