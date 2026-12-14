import type { RegisterUserDto } from '../../application/auth/dtos/register-user.dto.ts';
import type { UpdateUserDto } from '../../application/users/dtos/update-user.dto.ts';
import type { UserEntity } from '../entities/user.entity.ts';

export abstract class UserRepository {
  abstract create(registerUserDto: RegisterUserDto): Promise<UserEntity>;
  abstract getAll(): Promise<UserEntity[]>;
  abstract findById(id: string): Promise<UserEntity>;
  abstract findByEmail(email: string): Promise<UserEntity>;
  abstract findByCpf(cpf: string): Promise<UserEntity>;
  abstract updateById(updateUserDto: UpdateUserDto): Promise<UserEntity>;
  abstract deleteById(id: string): Promise<UserEntity>;
  abstract updateResetTokenByEmail(email: string, token: string, expiresAt: Date): Promise<void>;
  abstract updatePassword(email: string, hashedPassword: string): Promise<void>;
  abstract clearResetToken(email: string): Promise<void>;
}
