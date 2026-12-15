import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';
import type { CatalogCategory } from '../interfaces/catalog-filters.interface';
import type { CategoryOption } from '../interfaces/category-option.interface';

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { label: 'todas' },
  { value: 'guitarra', label: 'guitarra' },
  { value: 'contrabaixo', label: 'contrabaixo' },
  { value: 'violao', label: 'violão' },
];

export const STRING_NUM_OPTIONS = [6, 5, 4];

/** Category name shown to customers, from the API code. */
export const CATEGORY_LABELS: Record<InstrumentCategoryCode, string> = {
  GUITARRA: 'guitarra',
  CONTRABAIXO: 'contrabaixo',
  VIOLAO: 'violão',
};

/** URL category of an API category code. */
export const CATALOG_CATEGORY_BY_CODE: Record<InstrumentCategoryCode, CatalogCategory> = {
  GUITARRA: 'guitarra',
  CONTRABAIXO: 'contrabaixo',
  VIOLAO: 'violao',
};

/** Categories accepted in the URL (?categoria=). */
export const CATALOG_CATEGORIES: readonly CatalogCategory[] = ['guitarra', 'contrabaixo', 'violao'];
