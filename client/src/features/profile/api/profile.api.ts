import { http } from '@/shared/lib/http';
import type { User } from '@/shared/interfaces/user.interface';
import type { UpdateUserParams } from '../interfaces/update-user-params.interface';
import type { UploadProfilePictureParams } from '../interfaces/upload-profile-picture-params.interface';

export const updateUser = async ({ id, user }: UpdateUserParams): Promise<User> => {
  const response = await http.put<User>(`users/${id}`, user);
  return response.data;
};

/** Sends the profile picture as multipart/form-data (PNG, JPEG or WEBP up to 2 MB). */
export const uploadProfilePicture = async ({
  id,
  image,
}: UploadProfilePictureParams): Promise<User> => {
  const formData = new FormData();
  formData.append('image', image);

  const response = await http.put<User>(`users/${id}/profile-picture`, formData);
  return response.data;
};
