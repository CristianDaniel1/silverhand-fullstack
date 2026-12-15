import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { axiosInstance } from '../../libs/axios';
import type { Order, PaymentMethod } from '../../types';
import { CustomError } from '../../utils/CustomError';

/** Places an order with the cart content, shipped to the address of the user's profile. */
export const createOrder = async ({ paymentMethod }: { paymentMethod: PaymentMethod }) => {
  try {
    const response: AxiosResponse<Order> = await axiosInstance.post('orders', { paymentMethod });

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(error.response?.data.error, error.response?.status);
    }
  }
};
