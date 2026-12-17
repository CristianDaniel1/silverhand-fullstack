import type { InstrumentCategoryCode } from '../interfaces/instrument.interface';

/** Category name shown to people, from the API code. */
export const CATEGORY_LABELS: Record<InstrumentCategoryCode, string> = {
  GUITARRA: 'Guitarra',
  CONTRABAIXO: 'Contrabaixo',
  VIOLAO: 'Violão',
};
