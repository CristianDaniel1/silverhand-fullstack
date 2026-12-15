import { useQuery } from '@tanstack/react-query';
import { fetchSession } from '../../api/auth.api';
import { authKeys } from '../../api/auth.keys';
import { SESSION_STALE_TIME_MS } from '../../constants/auth.constants';

/**
 * Signed-in user. `isError` is true for visitors (the API answers 401).
 *
 * @param isEnabled - Skips the request while false.
 */
export const useAuth = (isEnabled = true) => {
  const { data, isPending, isError, error } = useQuery({
    queryKey: authKeys.session(),
    queryFn: fetchSession,
    staleTime: SESSION_STALE_TIME_MS,
    retry: false,
    enabled: isEnabled,
  });

  return { userAuth: data, isPending, isError, error };
};
