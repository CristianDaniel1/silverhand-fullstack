import type { Page } from '../../../domain/shared/interfaces/page.interface.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { GetUsersDto } from '../dtos/get-users.dto.ts';

export interface GetUsersUseCase {
  execute(dto: GetUsersDto): Promise<Page<UserEntity>>;
}

export class GetUsers implements GetUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  execute(dto: GetUsersDto): Promise<Page<UserEntity>> {
    return this.userRepository.findMany(dto);
  }
}
