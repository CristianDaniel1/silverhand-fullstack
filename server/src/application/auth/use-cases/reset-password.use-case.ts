import type { SessionRepository } from '../../../domain/auth/repositories/session.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { PasswordHasher } from '../../ports/password-hasher.port.ts';
import type { TokenService } from '../../ports/token.port.ts';
import type { ResetPasswordDto } from '../dtos/reset-password.dto.ts';

export interface ResetPasswordUseCase {
  execute(dto: ResetPasswordDto): Promise<void>;
}

/** Sets a new password from a reset link. The token works once and every session is ended. */
export class ResetPassword implements ResetPasswordUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly sessionRepository: SessionRepository,
    private readonly tokenService: TokenService,
    private readonly passwordHasher: PasswordHasher,
    private readonly clock: Clock,
  ) {}

  async execute({ token, newPassword }: ResetPasswordDto): Promise<void> {
    const now = this.clock.now();
    const tokenHash = this.tokenService.hashToken(token);
    const user = await this.userRepository.findByResetToken(tokenHash, now);

    if (!user) {
      throw CustomError.badRequest(
        'INVALID_RESET_TOKEN',
        'Link de redefinição inválido ou expirado',
      );
    }

    const passwordHash = await this.passwordHasher.hash(newPassword);
    await this.userRepository.updatePassword(user.id, passwordHash);
    await this.userRepository.clearResetToken(user.id);
    await this.sessionRepository.revokeAllForUser(user.id, now);
  }
}
