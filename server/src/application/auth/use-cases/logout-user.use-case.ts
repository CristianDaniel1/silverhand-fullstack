import type { SessionRepository } from '../../../domain/auth/repositories/session.repository.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { TokenService } from '../../ports/token.port.ts';

export interface LogoutUserUseCase {
  execute(refreshToken?: string): Promise<void>;
}

/** Ends the session of a refresh token. Works with missing or expired tokens too. */
export class LogoutUser implements LogoutUserUseCase {
  constructor(
    private readonly sessionRepository: SessionRepository,
    private readonly tokenService: TokenService,
    private readonly clock: Clock,
  ) {}

  async execute(refreshToken?: string): Promise<void> {
    if (!refreshToken) return;

    const tokenHash = this.tokenService.hashToken(refreshToken);
    const session = await this.sessionRepository.findByTokenHash(tokenHash);
    if (!session || session.isRevoked) return;

    await this.sessionRepository.revoke(session.id, this.clock.now());
  }
}
