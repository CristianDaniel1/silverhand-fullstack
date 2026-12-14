import { UserRepository } from '../../../domain/repositories/user.repository';
import { UserResponseDto } from '../dtos/user-response.dto';
import { CreateUserDto } from '../dtos/create-user.dto';
import { BcryptAdapter } from '../../../config/bcrypt.adapter';

export interface CreateUserUseCase {
  execute(dto: CreateUserDto): Promise<UserResponseDto>;
}

export class CreateUser implements CreateUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(dto: CreateUserDto): Promise<UserResponseDto> {
    const password = await BcryptAdapter.hashAsync(dto.password);
    const user = await this.repository.create(
      CreateUserDto.create({ ...dto, password })
    );

    return UserResponseDto.fromEntity(user);
  }
}
