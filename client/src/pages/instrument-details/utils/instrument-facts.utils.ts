import { CATEGORY_LABELS } from '@/shared/data/instrument-categories.data';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import type { DetailFact } from '../interfaces/detail-fact.interface';

const stockLabel = (stock: number): string => {
  if (stock <= 0) return 'Esgotado';
  return stock === 1 ? '1 unidade' : `${stock} unidades`;
};

/** Key facts shown in boxes on the product page. */
export const instrumentFacts = (instrument: Instrument): DetailFact[] => [
  { label: 'Número de cordas', value: String(instrument.stringNum) },
  { label: 'Categoria', value: CATEGORY_LABELS[instrument.category] },
  { label: 'Marca', value: instrument.brand },
  { label: 'Em estoque', value: stockLabel(instrument.stock) },
];
