import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { login } from '../../api/auth.api';

export const useLogin = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,
    onSuccess: async () => {
      // Every cached query may depend on who is signed in (session, cart, orders).
      await queryClient.invalidateQueries();
      await navigate('/');
      toast.success('Login realizado com sucesso');
    },
    onError: () => {
      toast.error('Dados incorretos!');
    },
  });
};
