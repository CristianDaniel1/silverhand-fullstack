import type { ChangeEvent } from 'react';
import defaultProfileImage from '@/assets/profile.jpg';
import { CameraIcon } from '@/shared/components/icons/CameraIcon';
import type { User } from '@/shared/interfaces/user.interface';
import { cn } from '@/shared/lib/cn';
import { useUploadProfilePicture } from '../hooks/mutations/useUploadProfilePicture';

interface ProfilePictureProps {
  user: User;
}

export const ProfilePicture = ({ user }: ProfilePictureProps) => {
  const { mutate, isPending } = useUploadProfilePicture();

  const handleChangeImage = (event: ChangeEvent<HTMLInputElement>) => {
    const image = event.target.files?.[0];
    if (image) mutate({ id: user.id, image });
    event.target.value = '';
  };

  return (
    <div className="relative mx-auto mb-8 size-25 sm:mx-0 sm:mb-0">
      <img
        src={user.profilePic ?? defaultProfileImage}
        alt="Foto de perfil"
        className={cn('h-full w-full rounded-full object-cover', isPending && 'animate-pulse')}
      />
      <label
        htmlFor="profile-image"
        className="absolute top-0 left-0 h-full w-full cursor-pointer rounded-full p-2 duration-200"
      >
        <input
          type="file"
          id="profile-image"
          className="sr-only"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleChangeImage}
          disabled={isPending}
          aria-label="Alterar foto de perfil"
        />
        <CameraIcon className="absolute -right-2 bottom-0 size-9 rounded-full bg-white p-[6px] text-secundary shadow-md" />
      </label>
    </div>
  );
};
