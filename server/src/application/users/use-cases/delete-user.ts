import type { UserEntity } from '../../../domain/entities/user.entity.ts';
import { Role } from '../../../domain/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/repositories/user.repository.ts';
import { UserResponseDto } from '../dtos/user-response.dto.ts';
import { CustomError } from '../../../shared/errors/custom.error.ts';

export interface DeleteUserUseCase {
  execute(id: string, loggedUser?: UserEntity): Promise<UserResponseDto>;
}

export class DeleteUser implements DeleteUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(id: string, loggedUser?: UserEntity): Promise<UserResponseDto> {
    if (loggedUser?.role !== Role.ADMIN && loggedUser?.id !== id)
      throw CustomError.forbidden('Ação não permitida');

    const user = await this.repository.deleteById(id);
    return UserResponseDto.fromEntity(user);
  }
}
