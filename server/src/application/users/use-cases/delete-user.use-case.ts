import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';

export interface DeleteUserUseCase {
  execute(actor: UserEntity, id: string): Promise<void>;
}

/**
 * Deletes an account. Accounts with orders are kept, since orders must stay traceable.
 * Admins cannot delete themselves, so the store always keeps one.
 */
export class DeleteUser implements DeleteUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(actor: UserEntity, id: string): Promise<void> {
    actor.assertCanManage(id);
    if (actor.id === id && actor.isAdmin) {
      throw CustomError.businessRule(
        'OWN_ADMIN_ACCOUNT',
        'Administradores não podem excluir a própria conta',
      );
    }

    const user = await this.userRepository.findById(id);
    if (!user) throw CustomError.notFound('USER_NOT_FOUND', 'Usuário não encontrado');

    const hasOrders = await this.userRepository.hasOrders(id);
    if (hasOrders) {
      throw CustomError.conflict('USER_HAS_ORDERS', 'Contas com pedidos não podem ser excluídas');
    }

    await this.userRepository.delete(id);
  }
}
