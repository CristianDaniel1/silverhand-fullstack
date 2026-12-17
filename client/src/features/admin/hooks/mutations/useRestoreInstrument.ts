import { restoreInstrument } from '../../api/admin.api';
import { useInstrumentMutation } from './useInstrumentMutation';

export const useRestoreInstrument = () =>
  useInstrumentMutation({
    mutationFn: restoreInstrument,
    successMessage: 'Instrumento de volta à loja',
    errorMessage: 'Não foi possível restaurar o instrumento',
  });
