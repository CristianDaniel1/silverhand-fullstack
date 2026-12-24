import { useQuery } from '@tanstack/react-query';
import { fetchSession } from '../../api/auth.api';
import { authKeys } from '../../api/auth.keys';
import { SESSION_STALE_TIME_MS } from '../../constants/auth.constants';

/** Signed-in user. `isError` is true for visitors (the API answers 401). */
export const useAuth = () => {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: authKeys.session(),
    queryFn: fetchSession,
    staleTime: SESSION_STALE_TIME_MS,
    retry: false,
  });

  return { userAuth: data, isPending, isError, error, refetch };
};
