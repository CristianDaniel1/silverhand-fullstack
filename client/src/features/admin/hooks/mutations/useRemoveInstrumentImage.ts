import { removeInstrumentImage } from '../../api/admin.api';
import { useInstrumentMutation } from './useInstrumentMutation';

export const useRemoveInstrumentImage = () =>
  useInstrumentMutation({
    mutationFn: removeInstrumentImage,
    successMessage: 'Foto removida',
    errorMessage: 'Não foi possível remover a foto',
  });
