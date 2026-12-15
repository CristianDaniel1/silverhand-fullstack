import axios from 'axios';
import { axiosInstance } from '../../libs/axios';
import { CustomError } from '../../utils/CustomError';

interface ResetPasswordParams {
  /** Token from the link sent by e-mail. */
  token: string;
  newPassword: string;
}

export const resetPassword = async ({ token, newPassword }: ResetPasswordParams) => {
  try {
    const response = await axiosInstance.post('auth/reset-password', {
      token,
      newPassword,
    });

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(error.response?.data.error, error.response?.status);
    }
  }
};
