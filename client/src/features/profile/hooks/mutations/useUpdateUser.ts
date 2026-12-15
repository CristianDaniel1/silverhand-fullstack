import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { SESSION_QUERY_KEY } from '@/shared/constants/session.constants';
import { updateUser } from '../../api/profile.api';

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY });
      toast.success('Atualizado com sucesso!');
    },
    onError: (error) => {
      toast.error(error.message || 'Erro ao atualizar seu perfil');
    },
  });
};
