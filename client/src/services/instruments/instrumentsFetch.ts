import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { axiosInstance } from '../../libs/axios';
import type { InstrumentCategory, PaginatedInstruments } from '../../types';
import { CustomError } from '../../utils/CustomError';

export interface FetchInstrumentsParams {
  page?: number;
  limit?: number;
  category: InstrumentCategory | null;
  stringNum?: number | undefined;
  search?: string | undefined;
}

interface FetchInstruments extends FetchInstrumentsParams {
  signal: AbortSignal;
}

export const fetchInstruments = async ({
  page = 1,
  limit = 8,
  category,
  stringNum,
  search,
  signal,
}: FetchInstruments) => {
  // axios encodes the params (a search like "Jazz & Blues" must not break the URL)
  const params = { page, limit, category: category ?? undefined, stringNum, search };

  try {
    const response: AxiosResponse<PaginatedInstruments> = await axiosInstance.get('instruments', {
      params,
      signal,
    });

    const { page: currentPage, lastPage } = response.data;

    const nextCursor = currentPage === lastPage ? undefined : currentPage + 1;
    return { data: response.data, nextCursor };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new CustomError(error.response?.data.error, error.response?.status);
    }
  }
};
