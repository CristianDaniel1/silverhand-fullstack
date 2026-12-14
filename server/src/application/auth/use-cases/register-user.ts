import { BcryptAdapter } from '../../../config/bcrypt.adapter.ts';
import { JwtAdapter } from '../../../config/jwt.adapter.ts';
import type { UserEntity } from '../../../domain/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/repositories/user.repository.ts';
import { UserResponseDto } from '../../users/dtos/user-response.dto.ts';
import { CustomError } from '../../../shared/errors/custom.error.ts';
import type { RegisterUserDto } from '../dtos/register-user.dto.ts';

export interface RegisterUserUseCase {
  execute(dto: RegisterUserDto, loggedUser?: UserEntity): Promise<any>;
}

export class RegisterUser implements RegisterUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(dto: RegisterUserDto): Promise<any> {
    const userDto = { ...dto };

    userDto.password = await BcryptAdapter.hashAsync(dto.password);

    const user = await this.repository.create(userDto);

    const token = await JwtAdapter.generateToken({ id: user.id });
    if (!token) throw CustomError.internalServer('Erro ao criar JWT');

    const userResponse = UserResponseDto.fromEntity(user);

    return {
      user: userResponse,
      token,
    };
  }
}
