import type { SessionRepository } from '../../../domain/auth/repositories/session.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { TokenService } from '../../ports/token.port.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';
import type { IssuedTokensDto } from '../dtos/issued-tokens.dto.ts';
import type { RefreshSessionDto } from '../dtos/refresh-session.dto.ts';
import type { SessionIssuerService } from '../services/session-issuer.service.ts';

export interface RefreshSessionUseCase {
  execute(dto: RefreshSessionDto): Promise<IssuedTokensDto>;
}

/**
 * Exchanges a refresh token for new tokens (rotation). Reusing an already rotated token
 * revokes every session of the user, since it means the token was stolen.
 */
export class RefreshSession implements RefreshSessionUseCase {
  constructor(
    private readonly sessionRepository: SessionRepository,
    private readonly tokenService: TokenService,
    private readonly sessionIssuer: SessionIssuerService,
    private readonly unitOfWork: UnitOfWork,
    private readonly clock: Clock,
  ) {}

  private static invalidSession() {
    return CustomError.unauthorized('INVALID_SESSION', 'Sessão expirada, faça login novamente');
  }

  async execute({ refreshToken, userAgent }: RefreshSessionDto): Promise<IssuedTokensDto> {
    if (!refreshToken) throw RefreshSession.invalidSession();

    const now = this.clock.now();
    const tokenHash = this.tokenService.hashToken(refreshToken);
    const session = await this.sessionRepository.findByTokenHash(tokenHash);
    if (!session) throw RefreshSession.invalidSession();

    if (!session.isRevoked && session.isExpired(now)) throw RefreshSession.invalidSession();

    const tokens = await this.unitOfWork.run(async ({ sessionRepository }) => {
      const isFirstUse = await sessionRepository.revoke(session.id, now);
      if (!isFirstUse) return null;
      return this.sessionIssuer.issue(session.userId, userAgent, sessionRepository);
    });
    if (tokens) return tokens;

    await this.sessionRepository.revokeAllForUser(session.userId, now);
    throw RefreshSession.invalidSession();
  }
}
