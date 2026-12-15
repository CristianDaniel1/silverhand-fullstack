import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { ImageStorage } from '../../ports/image-storage.port.ts';
import type { ImageFile } from '../../ports/interfaces/image-file.interface.ts';

export interface UpdateProfilePictureUseCase {
  execute(actor: UserEntity, id: string, image: ImageFile): Promise<UserEntity>;
}

export class UpdateProfilePicture implements UpdateProfilePictureUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly imageStorage: ImageStorage,
  ) {}

  async execute(actor: UserEntity, id: string, image: ImageFile): Promise<UserEntity> {
    actor.assertCanManage(id);

    const user = await this.userRepository.findById(id);
    if (!user) throw CustomError.notFound('USER_NOT_FOUND', 'Usuário não encontrado');

    const url = await this.imageStorage.upload({ ...image, folder: 'profiles' });
    return this.userRepository.update(id, { profilePic: url });
  }
}
