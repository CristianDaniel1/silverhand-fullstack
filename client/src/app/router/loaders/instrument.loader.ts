import type { LoaderFunctionArgs } from 'react-router';
import { catalogKeys, fetchInstrument, instrumentIdFromParam } from '@/features/catalog';
import { ApiError, isApiError } from '@/shared/lib/api-error';
import { queryClient } from '@/shared/lib/query-client';

const instrumentNotFound = () => new ApiError('Instrumento não encontrado', 404, 'NOT_FOUND');

/** Loads the instrument of the page before rendering it (and caches it for useInstrument). */
export const instrumentLoader = async ({ params }: LoaderFunctionArgs) => {
  const id = instrumentIdFromParam(params.instrumentId ?? '');
  if (!Number.isInteger(id)) throw instrumentNotFound();

  try {
    return await queryClient.fetchQuery({
      queryKey: catalogKeys.detail(id),
      queryFn: ({ signal }) => fetchInstrument(id, signal),
    });
  } catch (error) {
    if (isApiError(error) && error.isNotFound) throw instrumentNotFound();
    throw error;
  }
};
