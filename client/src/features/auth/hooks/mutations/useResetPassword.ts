import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { resetPassword } from '../../api/auth.api';

export const useResetPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: resetPassword,
    onSuccess: async () => {
      toast.info('Senha redefinida com sucesso! Faça o seu login');
      await navigate('/login');
    },
    onError: (error) => {
      toast.error(error.message || 'Erro ao atualizar a senha');
    },
  });
};
