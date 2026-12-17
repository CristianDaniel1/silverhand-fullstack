import { archiveInstrument } from '../../api/admin.api';
import { useInstrumentMutation } from './useInstrumentMutation';

export const useArchiveInstrument = () =>
  useInstrumentMutation({
    mutationFn: archiveInstrument,
    successMessage: 'Instrumento arquivado: saiu da loja',
    errorMessage: 'Não foi possível arquivar o instrumento',
  });
