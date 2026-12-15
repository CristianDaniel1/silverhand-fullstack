import type { Role } from '../../../domain/users/constants/role.constants.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';

/** Public view of a user: never includes the password hash. */
export class UserResponseDto {
  private constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly cpf: string,
    public readonly phoneNumber: string | null,
    public readonly zipCode: string,
    public readonly address: string,
    public readonly profilePic: string | null,
    public readonly role: Role,
    public readonly createdAt: string,
    public readonly updatedAt: string,
  ) {}

  static fromEntity(user: UserEntity): UserResponseDto {
    return new UserResponseDto(
      user.id,
      user.name,
      user.email,
      user.cpf,
      user.phoneNumber,
      user.zipCode,
      user.address,
      user.profilePic,
      user.role,
      user.createdAt.toISOString(),
      user.updatedAt.toISOString(),
    );
  }
}
