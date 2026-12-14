import type { UserEntity } from '../../../domain/entities/user.entity.ts';
import { Role } from '../../../domain/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/repositories/user.repository.ts';
import { UserResponseDto } from '../dtos/user-response.dto.ts';
import { CustomError } from '../../../shared/errors/custom.error.ts';
import { UpdateUserDto } from '../dtos/update-user.dto.ts';
import { BcryptAdapter } from '../../../config/bcrypt.adapter.ts';
import cloudinary from '../../../config/cloudinary.ts';

export interface UpdateUserUseCase {
  execute(dto: UpdateUserDto, loggedUser?: UserEntity): Promise<UserResponseDto>;
}

export class UpdateUser implements UpdateUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(dto: UpdateUserDto, loggedUser?: UserEntity): Promise<UserResponseDto> {
    if (loggedUser?.role !== Role.ADMIN && loggedUser?.id !== dto.id)
      throw CustomError.forbidden('Ação não permitida');

    const password = dto.password ? await BcryptAdapter.hashAsync(dto.password) : undefined;

    const profilePic = dto.profilePic
      ? (await cloudinary.uploader.upload(dto.profilePic)).secure_url
      : undefined;

    const user = await this.repository.updateById(
      UpdateUserDto.create({ ...dto, password, profilePic }),
    );

    return UserResponseDto.fromEntity(user);
  }
}
