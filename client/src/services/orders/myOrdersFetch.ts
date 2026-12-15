import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { axiosInstance } from '../../libs/axios';
import type { Order, Page } from '../../types';
import { CustomError } from '../../utils/CustomError';

export const myOrdersFetch = async () => {
  try {
    const response: AxiosResponse<Page<Order>> = await axiosInstance.get('orders/mine', {
      params: { limit: 50 },
    });
    return response.data.items;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(error.response?.data.error, error.response?.status);
    }
  }
};
