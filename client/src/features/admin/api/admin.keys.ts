import { INSTRUMENTS_QUERY_KEY } from '@/shared/constants/query.constants';
import type { AdminInstrumentFilters } from '../interfaces/admin-instrument-filters.interface';
import type { UserFilters } from '../interfaces/user-filters.interface';

/**
 * Query keys of the admin panel. Instrument keys live under the catalog's root, so one
 * invalidation after an edit refreshes the admin tables and the store alike.
 */
export const adminKeys = {
  all: ['admin'] as const,
  summary: () => [...adminKeys.all, 'summary'] as const,
  users: () => [...adminKeys.all, 'users'] as const,
  userList: (filters: UserFilters) => [...adminKeys.users(), filters] as const,
  instruments: () => [...INSTRUMENTS_QUERY_KEY, 'admin'] as const,
  instrumentList: (filters: AdminInstrumentFilters) =>
    [...adminKeys.instruments(), 'list', filters] as const,
  instrument: (id: number) => [...adminKeys.instruments(), 'detail', id] as const,
};
