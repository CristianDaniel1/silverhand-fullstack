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
    <div className="relative size-24 shrink-0">
      <img
        src={user.profilePic ?? defaultProfileImage}
        alt="Sua foto de perfil"
        className={cn('size-full rounded-full object-cover', isPending && 'animate-pulse')}
      />
      <label
        className={cn(
          'absolute -right-1 -bottom-1 flex size-9 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-bone text-ink transition-colors hover:bg-ember',
          'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ember',
        )}
      >
        <input
          type="file"
          className="sr-only"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleChangeImage}
          disabled={isPending}
          aria-label="Trocar foto de perfil (PNG, JPEG ou WEBP até 2 MB)"
        />
        <CameraIcon className="size-5" />
      </label>
    </div>
  );
};
