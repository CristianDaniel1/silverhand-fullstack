import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { SESSION_QUERY_KEY } from '@/shared/constants/session.constants';
import { updateUser } from '../../api/profile.api';

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: (user) => {
      queryClient.setQueryData(SESSION_QUERY_KEY, user);
      toast.success('Dados atualizados');
    },
    onError: (error) => {
      toast.error(error.message || 'Não foi possível atualizar seus dados');
    },
  });
};
