import { useQuery } from '@tanstack/react-query';
import { fetchAdminInstrument } from '../../api/admin.api';
import { adminKeys } from '../../api/admin.keys';

export const useAdminInstrument = (id: number) =>
  useQuery({
    queryKey: adminKeys.instrument(id),
    queryFn: ({ signal }) => fetchAdminInstrument(id, signal),
  });
