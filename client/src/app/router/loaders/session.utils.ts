import { authKeys, fetchSession, SESSION_STALE_TIME_MS } from '@/features/auth';
import { isApiError } from '@/shared/lib/api-error';
import { queryClient } from '@/shared/lib/query-client';

/**
 * The recent answer that nobody is signed in, if the store already got it. Signing in fetches
 * the session again, which clears it.
 */
const recentVisitorError = () => {
  const session = queryClient.getQueryState(authKeys.session());
  if (!session || !isApiError(session.error)) return undefined;

  const isRecent = Date.now() - session.errorUpdatedAt < SESSION_STALE_TIME_MS;
  return session.error.isUnauthorized && isRecent ? session.error : undefined;
};

/**
 * Session from the cache when fresh; otherwise asks the API. Rejects with 401 for visitors,
 * at once when the store has just learned that nobody is signed in.
 */
export const fetchCachedSession = async () => {
  const visitorError = recentVisitorError();
  if (visitorError) throw visitorError;

  return queryClient.fetchQuery({
    queryKey: authKeys.session(),
    queryFn: fetchSession,
    staleTime: SESSION_STALE_TIME_MS,
  });
};
