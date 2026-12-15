import { http } from '@/shared/lib/http';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import type { Page } from '@/shared/interfaces/page.interface';
import { CATALOG_PAGE_SIZE } from '../constants/catalog.constants';
import type { FetchInstrumentsParams } from '../interfaces/fetch-instruments-params.interface';

export const fetchInstruments = async ({
  page,
  category,
  stringNum,
  search,
  signal,
}: FetchInstrumentsParams): Promise<Page<Instrument>> => {
  // axios encodes the params (a search like "Jazz & Blues" must not break the URL)
  const params = { page, limit: CATALOG_PAGE_SIZE, category, stringNum, search };
  const response = await http.get<Page<Instrument>>('instruments', { params, signal });
  return response.data;
};

export const fetchInstrument = async (id: number, signal?: AbortSignal): Promise<Instrument> => {
  const response = await http.get<Instrument>(`instruments/${id}`, { signal });
  return response.data;
};
