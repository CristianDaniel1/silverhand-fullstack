import type { SessionRepository } from '../../../domain/auth/repositories/session.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { PasswordHasher } from '../../ports/password-hasher.port.ts';
import type { ChangePasswordDto } from '../dtos/change-password.dto.ts';

export interface ChangePasswordUseCase {
  execute(actor: UserEntity, id: string, dto: ChangePasswordDto): Promise<void>;
}

/** Changes the password after confirming the current one, ending every session. */
export class ChangePassword implements ChangePasswordUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly sessionRepository: SessionRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly clock: Clock,
  ) {}

  async execute(actor: UserEntity, id: string, dto: ChangePasswordDto): Promise<void> {
    if (actor.id !== id) throw CustomError.forbidden('Só é possível alterar a própria senha');

    const isCurrentValid = await this.passwordHasher.compare(dto.currentPassword, actor.password);
    if (!isCurrentValid) {
      throw CustomError.badRequest('INVALID_PASSWORD', 'Senha atual incorreta');
    }

    const passwordHash = await this.passwordHasher.hash(dto.newPassword);
    await this.userRepository.updatePassword(id, passwordHash);
    await this.sessionRepository.revokeAllForUser(id, this.clock.now());
  }
}
