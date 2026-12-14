import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { axiosInstance } from '../../libs/axios';
import type { UpdateUserType } from '../../schemas/updateUser.ts';
import type { UserAuth } from '../../types';
import { CustomError } from '../../utils/CustomError.tsx';

interface UpdateUserParams {
  user: UpdateUserType;
  id: string;
}

export const updateUser = async ({ user, id }: UpdateUserParams) => {
  try {
    const response: AxiosResponse<UserAuth> = await axiosInstance.put(`users/${id}`, user);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(
        error.response?.data.error || error.response?.data.message,
        error.response?.status,
      );
    }
  }
};
