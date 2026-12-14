import type { UserEntity } from '../../../domain/entities/user.entity';
import { Role } from '../../../domain/entities/user.entity';
import type { UserRepository } from '../../../domain/repositories/user.repository';
import { UserResponseDto } from '../dtos/user-response.dto';
import { CustomError } from '../../../shared/errors/custom.error';
import { UpdateUserDto } from '../dtos/update-user.dto';
import { BcryptAdapter } from '../../../config/bcrypt.adapter';
import cloudinary from '../../../config/cloudinary';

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
