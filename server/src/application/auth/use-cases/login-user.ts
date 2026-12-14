import { BcryptAdapter } from '../../../config/bcrypt.adapter.ts';
import { JwtAdapter } from '../../../config/jwt.adapter.ts';
import type { UserRepository } from '../../../domain/repositories/user.repository.ts';
import { UserResponseDto } from '../../users/dtos/user-response.dto.ts';
import { CustomError } from '../../../shared/errors/custom.error.ts';
import type { LoginUserDto } from '../dtos/login-user.dto.ts';

export interface LoginUserUseCase {
  execute(dto: LoginUserDto): Promise<any>;
}

export class LoginUser implements LoginUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(dto: LoginUserDto): Promise<any> {
    const user = await this.repository.findByEmail(dto.email);

    if (!user) throw CustomError.badRequest('E-mail ou senha incorretos');

    const isMatching = await BcryptAdapter.compareAsync(dto.password, user.password);
    if (!isMatching) throw CustomError.badRequest('E-mail ou senha incorretos');

    const token = await JwtAdapter.generateToken({ id: user.id });
    if (!token) throw CustomError.internalServer('Error while creating JWT');

    const userDto = UserResponseDto.fromEntity(user);

    return {
      user: userDto,
      token,
    };
  }
}
