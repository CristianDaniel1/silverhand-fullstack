import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchAdminInstruments } from '../../api/admin.api';
import { adminKeys } from '../../api/admin.keys';
import type { AdminInstrumentFilters } from '../../interfaces/admin-instrument-filters.interface';

export const useAdminInstruments = (filters: AdminInstrumentFilters) =>
  useQuery({
    queryKey: adminKeys.instrumentList(filters),
    queryFn: ({ signal }) => fetchAdminInstruments(filters, signal),
    placeholderData: keepPreviousData,
  });
