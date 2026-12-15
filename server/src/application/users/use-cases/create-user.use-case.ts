import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { PasswordHasher } from '../../ports/password-hasher.port.ts';
import { ACCOUNT_CONFLICT_MESSAGES } from '../constants/user.constants.ts';
import type { CreateUserDto } from '../dtos/create-user.dto.ts';

export interface CreateUserUseCase {
  execute(dto: CreateUserDto): Promise<UserEntity>;
}

/** Admin-only creation, which may set the role. */
export class CreateUser implements CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(dto: CreateUserDto): Promise<UserEntity> {
    const conflictingField = await this.userRepository.findConflict({
      email: dto.email,
      cpf: dto.cpf,
    });
    if (conflictingField) {
      throw CustomError.conflict('ACCOUNT_EXISTS', ACCOUNT_CONFLICT_MESSAGES[conflictingField]);
    }

    const passwordHash = await this.passwordHasher.hash(dto.password);
    return this.userRepository.create({ ...dto, password: passwordHash });
  }
}
