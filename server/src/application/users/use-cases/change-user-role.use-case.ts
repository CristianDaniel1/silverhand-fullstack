import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { ChangeUserRoleDto } from '../dtos/change-user-role.dto.ts';

export interface ChangeUserRoleUseCase {
  execute(actor: UserEntity, id: string, dto: ChangeUserRoleDto): Promise<UserEntity>;
}

/** Promotes or demotes a user (admin only). */
export class ChangeUserRole implements ChangeUserRoleUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(actor: UserEntity, id: string, { role }: ChangeUserRoleDto): Promise<UserEntity> {
    if (actor.id === id) {
      throw CustomError.businessRule('OWN_ROLE', 'Não é possível alterar o próprio papel');
    }

    const user = await this.userRepository.findById(id);
    if (!user) throw CustomError.notFound('USER_NOT_FOUND', 'Usuário não encontrado');

    return this.userRepository.updateRole(id, role);
  }
}
