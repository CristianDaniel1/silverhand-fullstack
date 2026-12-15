import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { register } from '../../api/auth.api';
import { authKeys } from '../../api/auth.keys';

export const useRegister = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: register,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: authKeys.session() });
      await navigate('/');
      toast.success('Cadastro feito com sucesso!');
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
