import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';
import { CATEGORY_LABELS } from '@/shared/data/instrument-categories.data';
import { ARCHIVED_FILTERS } from '../data/instrument-options.data';
import type { ArchivedFilter } from '../interfaces/admin-instrument-filters.interface';

/** Narrows untrusted text (a URL param, a select value) to a category code. */
export const isCategoryCode = (value: string | null): value is InstrumentCategoryCode =>
  Boolean(value && Object.hasOwn(CATEGORY_LABELS, value));

export const readCategory = (value: string | null): InstrumentCategoryCode | undefined =>
  isCategoryCode(value) ? value : undefined;

export const readArchived = (value: string | null): ArchivedFilter =>
  ARCHIVED_FILTERS.find((filter) => filter === value) ?? 'exclude';
