import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { CustomError } from '../../utils/CustomError';
import { axiosInstance } from '../../libs/axios';
import type { CartItem } from '../../types';

/** Sets the absolute quantity of a cart line. */
export const updateCartItem = async ({ id, quantity }: { id: number; quantity: number }) => {
  try {
    const response: AxiosResponse<CartItem> = await axiosInstance.patch(`cart/items/${id}`, {
      quantity,
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(error.response?.data.error, error.response?.status);
    }
  }
};
