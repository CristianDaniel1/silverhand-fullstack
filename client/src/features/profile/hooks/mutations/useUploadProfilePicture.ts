import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { SESSION_QUERY_KEY } from '@/shared/constants/session.constants';
import { uploadProfilePicture } from '../../api/profile.api';

export const useUploadProfilePicture = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadProfilePicture,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY });
      toast.success('Foto atualizada!');
    },
    onError: (error) => {
      toast.error(error.message || 'Não foi possível enviar a foto');
    },
  });
};
