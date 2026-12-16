import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ROUTES } from '@/shared/constants/routes.constants';
import { logout } from '../../api/auth.api';

export const useLogout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      // Drops the session, cart and orders of the user who left.
      queryClient.removeQueries();
      await navigate(ROUTES.login);
    },
    onError: () => {
      toast.error('Ocorreu um erro ao sair');
    },
  });
};
