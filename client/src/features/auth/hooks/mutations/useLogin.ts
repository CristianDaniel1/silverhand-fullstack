import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { RETURN_TO_PARAM, ROUTES } from '@/shared/constants/routes.constants';
import { firstName } from '@/shared/utils/string.utils';
import { safeReturnPath } from '@/shared/utils/redirect.utils';
import { login } from '../../api/auth.api';

/** Signs in and goes back to the page that asked for the login (or the home page). */
export const useLogin = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnPath = safeReturnPath(searchParams.get(RETURN_TO_PARAM)) ?? ROUTES.home;

  return useMutation({
    mutationFn: login,
    onSuccess: async (user) => {
      // Every cached query may depend on who is signed in (session, cart, orders).
      await queryClient.invalidateQueries();
      await navigate(returnPath, { replace: true });
      toast.success(`Bem-vindo de volta, ${firstName(user.name)}`);
    },
  });
};
