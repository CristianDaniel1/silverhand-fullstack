import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { axiosInstance } from '../../libs/axios';
import type { UserAuth } from '../../types';
import { CustomError } from '../../utils/CustomError.tsx';

interface UploadProfilePictureParams {
  id: string;
  image: File;
}

/** Sends the profile picture as multipart/form-data (PNG, JPEG or WEBP up to 2 MB). */
export const uploadProfilePicture = async ({ id, image }: UploadProfilePictureParams) => {
  const formData = new FormData();
  formData.append('image', image);

  try {
    const response: AxiosResponse<UserAuth> = await axiosInstance.put(
      `users/${id}/profile-picture`,
      formData,
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(error.response?.data.error, error.response?.status);
    }
  }
};
