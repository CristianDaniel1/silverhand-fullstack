import type { ChangeEvent } from 'react';
import { useState } from 'react';
import profileIcon from '../../assets/profile.jpg';
import { useUpdateUser } from '../../hooks/mutations/useUpdateUser.ts';
import type { UserAuth } from '../../types';
import { CameraIcon } from '../icons/CameraIcon.tsx';

interface ProfilePicProps {
  user: UserAuth;
}

export const ProfilePic = ({ user }: ProfilePicProps) => {
  const [selectedImg, setSelectedImg] = useState<null | string>(null);
  const { mutate, isPending } = useUpdateUser();

  function handleChangeImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files![0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = async () => {
      if (!reader.result) return;

      const base64Image = reader.result as string;
      setSelectedImg(base64Image);
      const updatedUser = { ...user, profilePic: base64Image };
      mutate({ user: updatedUser, id: user.id });
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="relative mx-auto mb-8 size-[6.25rem] sm:mx-0 sm:mb-0">
      <img
        src={user.profilePic || selectedImg || profileIcon}
        alt="Foto de perfil"
        className="h-full w-full rounded-full object-cover"
      />
      <label
        htmlFor="profile-image"
        className={`absolute left-0 top-0 h-full w-full cursor-pointer rounded-full p-2 duration-200 ${
          isPending ? 'animate-pulse' : ''
        }`}
      >
        <input
          type="file"
          id="profile-image"
          className="hidden"
          accept="image/*"
          onChange={handleChangeImage}
          disabled={isPending}
          aria-label="Alterar foto de perfil"
        />
        <CameraIcon className="absolute -right-2 bottom-0 size-9 rounded-full bg-white p-[6px] text-secundary shadow-md" />
      </label>
    </div>
  );
};
