import type { UserRepository } from '../../../domain/repositories/user.repository.ts';
import { UserResponseDto } from '../dtos/user-response.dto.ts';
import { CreateUserDto } from '../dtos/create-user.dto.ts';
import { BcryptAdapter } from '../../../config/bcrypt.adapter.ts';

export interface CreateUserUseCase {
  execute(dto: CreateUserDto): Promise<UserResponseDto>;
}

export class CreateUser implements CreateUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(dto: CreateUserDto): Promise<UserResponseDto> {
    const password = await BcryptAdapter.hashAsync(dto.password);
    const user = await this.repository.create(CreateUserDto.create({ ...dto, password }));

    return UserResponseDto.fromEntity(user);
  }
}
