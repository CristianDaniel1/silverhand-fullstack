import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { PasswordHasher } from '../../ports/password-hasher.port.ts';
import type { TokenService } from '../../ports/token.port.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';
import type { ResetPasswordDto } from '../dtos/reset-password.dto.ts';

export interface ResetPasswordUseCase {
  execute(dto: ResetPasswordDto): Promise<void>;
}

/** Sets a new password from a reset link. The token works once and every session is ended. */
export class ResetPassword implements ResetPasswordUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly tokenService: TokenService,
    private readonly passwordHasher: PasswordHasher,
    private readonly clock: Clock,
  ) {}

  private static invalidToken() {
    return CustomError.badRequest(
      'INVALID_RESET_TOKEN',
      'Link de redefinição inválido ou expirado',
    );
  }

  async execute({ token, newPassword }: ResetPasswordDto): Promise<void> {
    const now = this.clock.now();
    const tokenHash = this.tokenService.hashToken(token);
    const user = await this.userRepository.findByResetToken(tokenHash, now);
    if (!user) throw ResetPassword.invalidToken();

    const passwordHash = await this.passwordHasher.hash(newPassword);
    await this.unitOfWork.run(async ({ userRepository, sessionRepository }) => {
      const wasReset = await userRepository.resetPassword(tokenHash, passwordHash, now);
      if (!wasReset) throw ResetPassword.invalidToken();
      await sessionRepository.revokeAllForUser(user.id, now);
    });
  }
}
