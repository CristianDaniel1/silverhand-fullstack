import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';

export interface GetUserUseCase {
  execute(actor: UserEntity, id: string): Promise<UserEntity>;
}

/** A user's own account, or any account for admins. */
export class GetUser implements GetUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(actor: UserEntity, id: string): Promise<UserEntity> {
    actor.assertCanManage(id);

    const user = await this.userRepository.findById(id);
    if (!user) throw CustomError.notFound('USER_NOT_FOUND', 'Usuário não encontrado');
    return user;
  }
}
