import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { changeUserRole } from '../../api/admin.api';
import { adminKeys } from '../../api/admin.keys';
import { ROLE_LABELS } from '../../data/role-labels.data';

export const useChangeUserRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeUserRole,
    onSuccess: (user) => {
      void queryClient.invalidateQueries({ queryKey: adminKeys.users() });
      toast.success(`${user.name} agora é ${ROLE_LABELS[user.role].toLowerCase()}`);
    },
    onError: (error) => {
      toast.error(error.message || 'Não foi possível mudar o papel do usuário');
    },
  });
};
