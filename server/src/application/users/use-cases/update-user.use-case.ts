import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import { ACCOUNT_CONFLICT_MESSAGES } from '../constants/user.constants.ts';
import type { UpdateUserDto } from '../dtos/update-user.dto.ts';

export interface UpdateUserUseCase {
  execute(actor: UserEntity, id: string, dto: UpdateUserDto): Promise<UserEntity>;
}

/** Updates profile data. The role is never changed here (see ChangeUserRole). */
export class UpdateUser implements UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(actor: UserEntity, id: string, dto: UpdateUserDto): Promise<UserEntity> {
    actor.assertCanManage(id);

    const user = await this.userRepository.findById(id);
    if (!user) throw CustomError.notFound('USER_NOT_FOUND', 'Usuário não encontrado');

    const conflictingField = await this.userRepository.findConflict(
      { email: dto.email, cpf: dto.cpf },
      id,
    );
    if (conflictingField) {
      throw CustomError.conflict('ACCOUNT_EXISTS', ACCOUNT_CONFLICT_MESSAGES[conflictingField]);
    }

    return this.userRepository.update(id, dto);
  }
}
