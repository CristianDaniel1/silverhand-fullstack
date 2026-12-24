import { authKeys, fetchSession, SESSION_STALE_TIME_MS } from '@/features/auth';
import { queryClient } from '@/shared/lib/query-client';

/** Session from the cache when fresh; otherwise asks the API (rejects with 401 for visitors). */
export const fetchCachedSession = () =>
  queryClient.fetchQuery({
    queryKey: authKeys.session(),
    queryFn: fetchSession,
    staleTime: SESSION_STALE_TIME_MS,
  });
