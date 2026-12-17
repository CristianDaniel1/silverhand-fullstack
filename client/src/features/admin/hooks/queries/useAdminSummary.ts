import { useQuery } from '@tanstack/react-query';
import { fetchAdminSummary } from '../../api/admin.api';
import { adminKeys } from '../../api/admin.keys';

export const useAdminSummary = () =>
  useQuery({
    queryKey: adminKeys.summary(),
    queryFn: ({ signal }) => fetchAdminSummary(signal),
  });
