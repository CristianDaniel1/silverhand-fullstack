import { http } from '@/shared/lib/http';
import { parseResponse } from '@/shared/lib/parse-response';
import type { User } from '@/shared/interfaces/user.interface';
import { UserSchema } from '@/shared/schemas/user.response.schema';
import type { ChangePasswordParams } from '../interfaces/change-password-params.interface';
import type { UpdateUserParams } from '../interfaces/update-user-params.interface';
import type { UploadProfilePictureParams } from '../interfaces/upload-profile-picture-params.interface';

export const updateUser = async ({ id, user }: UpdateUserParams): Promise<User> => {
  const response = await http.put<unknown>(`users/${id}`, user);
  return parseResponse(UserSchema, response.data);
};

/** Changes the password; the API checks the current one first. */
export const changePassword = async ({
  id,
  currentPassword,
  newPassword,
}: ChangePasswordParams): Promise<void> => {
  await http.patch(`users/${id}/password`, { currentPassword, newPassword });
};

/** Sends the profile picture as multipart/form-data (PNG, JPEG or WEBP up to 2 MB). */
export const uploadProfilePicture = async ({
  id,
  image,
}: UploadProfilePictureParams): Promise<User> => {
  const formData = new FormData();
  formData.append('image', image);

  const response = await http.put<unknown>(`users/${id}/profile-picture`, formData);
  return parseResponse(UserSchema, response.data);
};
