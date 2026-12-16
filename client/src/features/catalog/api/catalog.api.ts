import { http } from '@/shared/lib/http';
import { parseResponse } from '@/shared/lib/parse-response';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import type { Page } from '@/shared/interfaces/page.interface';
import {
  InstrumentPageSchema,
  InstrumentSchema,
} from '@/shared/schemas/instrument.response.schema';
import { CATALOG_PAGE_SIZE } from '../constants/catalog.constants';
import type { CatalogFacets } from '../interfaces/catalog-facets.interface';
import type { FetchInstrumentsParams } from '../interfaces/fetch-instruments-params.interface';
import { CatalogFacetsSchema } from '../schemas/catalog-facets.response.schema';

export const fetchInstruments = async ({
  signal,
  limit = CATALOG_PAGE_SIZE,
  ...filters
}: FetchInstrumentsParams): Promise<Page<Instrument>> => {
  // axios encodes the params (a search like "Jazz & Blues" must not break the URL)
  const response = await http.get<unknown>('instruments', {
    params: { ...filters, limit },
    signal,
  });
  return parseResponse(InstrumentPageSchema, response.data);
};

/** An instrument by its slug (or numeric id, as old links used). */
export const fetchInstrument = async (
  slugOrId: string,
  signal?: AbortSignal,
): Promise<Instrument> => {
  const response = await http.get<unknown>(`instruments/${encodeURIComponent(slugOrId)}`, {
    signal,
  });
  return parseResponse(InstrumentSchema, response.data);
};

export const fetchCatalogFacets = async (signal?: AbortSignal): Promise<CatalogFacets> => {
  const response = await http.get<unknown>('instruments/facets', { signal });
  return parseResponse(CatalogFacetsSchema, response.data);
};
