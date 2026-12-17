import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';
import { CATEGORY_LABELS } from '@/shared/data/instrument-categories.data';
import type { ArchivedFilter } from '../interfaces/admin-instrument-filters.interface';

const ARCHIVED_FILTERS: readonly ArchivedFilter[] = ['exclude', 'only', 'include'];

/** Page number from the URL; anything invalid means the first page. */
export const readPage = (value: string | null): number => {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
};

/** Narrows untrusted text (a URL param, a select value) to a category code. */
export const isCategoryCode = (value: string | null): value is InstrumentCategoryCode =>
  Boolean(value && Object.hasOwn(CATEGORY_LABELS, value));

export const readCategory = (value: string | null): InstrumentCategoryCode | undefined =>
  isCategoryCode(value) ? value : undefined;

export const readArchived = (value: string | null): ArchivedFilter =>
  ARCHIVED_FILTERS.find((filter) => filter === value) ?? 'exclude';
