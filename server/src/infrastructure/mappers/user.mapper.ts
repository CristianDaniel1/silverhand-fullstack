import { UserEntity } from '../../domain/users/entities/user.entity.ts';
import type { UserRow } from '../interfaces/prisma-rows.interface.ts';

export class UserMapper {
  static toEntity(row: UserRow): UserEntity {
    return new UserEntity({
      id: row.id,
      name: row.name,
      email: row.email,
      cpf: row.cpf,
      phoneNumber: row.phoneNumber,
      password: row.password,
      zipCode: row.zipCode,
      address: row.address,
      profilePic: row.profilePic,
      role: row.role,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    });
  }
}
