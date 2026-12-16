import { useQuery } from '@tanstack/react-query';
import { fetchInstrument } from '../../api/catalog.api';
import { catalogKeys } from '../../api/catalog.keys';
import { INSTRUMENT_STALE_TIME_MS } from '../../constants/catalog.constants';

export const useInstrument = (slug: string) =>
  useQuery({
    queryKey: catalogKeys.detail(slug),
    queryFn: ({ signal }) => fetchInstrument(slug, signal),
    staleTime: INSTRUMENT_STALE_TIME_MS,
  });
