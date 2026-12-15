import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { axiosInstance } from '../../libs/axios';
import type { PaymentMethod } from '../../types';
import { CustomError } from '../../utils/CustomError';

export interface OrderQuote {
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  maxInstallments: number;
}

interface OrderQuoteParams {
  zipCode: string;
  paymentMethod: PaymentMethod;
  signal?: AbortSignal;
}

/** Prices the current cart (shipping, Pix discount and total) as the API will charge it. */
export const fetchOrderQuote = async ({ zipCode, paymentMethod, signal }: OrderQuoteParams) => {
  try {
    const response: AxiosResponse<OrderQuote> = await axiosInstance.get('orders/quote', {
      params: { zipCode, paymentMethod },
      signal,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(error.response?.data.error, error.response?.status);
    }
    throw error;
  }
};
