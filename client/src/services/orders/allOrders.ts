import type { AxiosResponse } from 'axios';
import axios from 'axios';
import type { Order, Page } from '../../types';
import { axiosInstance } from '../../libs/axios';
import { CustomError } from '../../utils/CustomError';

export const allOrdersFetch = async () => {
  try {
    const response: AxiosResponse<Page<Order>> = await axiosInstance.get('orders', {
      params: { limit: 50 },
    });
    return response.data.items;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(error.response?.data.error, error.response?.status);
    }
  }
};
