import type { SessionRepository } from '../../../domain/auth/repositories/session.repository.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { TokenService } from '../../ports/token.port.ts';
import { REFRESH_TOKEN_TTL_MS } from '../constants/auth.constants.ts';
import type { IssuedTokensDto } from '../dtos/issued-tokens.dto.ts';

/** Opens a session: a stored refresh token plus a short-lived access token. */
export class SessionIssuerService {
  constructor(
    private readonly sessionRepository: SessionRepository,
    private readonly tokenService: TokenService,
    private readonly clock: Clock,
  ) {}

  /** @param sessionRepository - Bound to a transaction, when the session is part of one. */
  async issue(
    userId: string,
    userAgent?: string,
    sessionRepository: SessionRepository = this.sessionRepository,
  ): Promise<IssuedTokensDto> {
    const refreshToken = this.tokenService.generateOpaqueToken();
    const refreshTokenExpiresAt = new Date(this.clock.now().getTime() + REFRESH_TOKEN_TTL_MS);

    await sessionRepository.create({
      userId,
      tokenHash: this.tokenService.hashToken(refreshToken),
      expiresAt: refreshTokenExpiresAt,
      userAgent,
    });

    return {
      accessToken: this.tokenService.signAccessToken({ userId }),
      refreshToken,
      refreshTokenExpiresAt,
    };
  }
}
