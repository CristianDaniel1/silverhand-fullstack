import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../../api/admin.api';
import { adminKeys } from '../../api/admin.keys';
import type { UserFilters } from '../../interfaces/user-filters.interface';

export const useUsers = (filters: UserFilters) =>
  useQuery({
    queryKey: adminKeys.userList(filters),
    queryFn: ({ signal }) => fetchUsers(filters, signal),
    placeholderData: keepPreviousData,
  });
