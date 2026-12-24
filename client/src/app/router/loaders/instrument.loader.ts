import { redirect, type LoaderFunctionArgs } from 'react-router';
import {
  catalogKeys,
  fetchInstrument,
  INSTRUMENT_STALE_TIME_MS,
  instrumentIdFromLegacyParam,
  instrumentPath,
  reuseListedInstrument,
} from '@/features/catalog';
import { ApiError, isApiError } from '@/shared/lib/api-error';
import { queryClient } from '@/shared/lib/query-client';

const instrumentNotFound = () => new ApiError('Instrumento não encontrado', 404, 'NOT_FOUND');

/** Fetches an instrument (by slug or id), turning a 404 into the "not found" page. */
const loadInstrument = async (slugOrId: string) => {
  try {
    return await queryClient.fetchQuery({
      queryKey: catalogKeys.detail(slugOrId),
      queryFn: ({ signal }) => fetchInstrument(slugOrId, signal),
      staleTime: INSTRUMENT_STALE_TIME_MS,
    });
  } catch (error) {
    if (isApiError(error) && error.isNotFound) throw instrumentNotFound();
    throw error;
  }
};

/**
 * Leaves the instrument of the page in the cache for useInstrument. One the store already
 * listed opens at once (the page refreshes it if needed); any other is loaded first.
 */
export const instrumentLoader = async ({ params }: LoaderFunctionArgs) => {
  if (!params.slug) throw instrumentNotFound();
  if (!reuseListedInstrument(queryClient, params.slug)) await loadInstrument(params.slug);
  return null;
};

/** Old product links ("/instrumentos-de-cordas/nome-42") move to the slug URL. */
export const legacyInstrumentLoader = async ({ params }: LoaderFunctionArgs) => {
  const id = instrumentIdFromLegacyParam(params.legacyParam ?? '');
  if (!id) throw instrumentNotFound();

  const instrument = await loadInstrument(String(id));
  return redirect(instrumentPath(instrument), 301);
};
