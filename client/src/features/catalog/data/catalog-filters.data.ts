import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';
import type { CatalogCategory, CatalogSort } from '../interfaces/catalog-filters.interface';
import type { FilterOption } from '../interfaces/filter-option.interface';

/** Categories accepted in the URL (?categoria=). */
export const CATALOG_CATEGORIES: readonly CatalogCategory[] = ['guitarra', 'contrabaixo', 'violao'];

export const CATEGORY_OPTIONS: FilterOption<CatalogCategory>[] = [
  { value: 'guitarra', label: 'Guitarras' },
  { value: 'contrabaixo', label: 'Contrabaixos' },
  { value: 'violao', label: 'Violões' },
];

export const STRING_NUM_OPTIONS: FilterOption<number>[] = [
  { value: 4, label: '4 cordas' },
  { value: 5, label: '5 cordas' },
  { value: 6, label: '6 cordas' },
];

export const SORT_OPTIONS: FilterOption<CatalogSort>[] = [
  { value: 'newest', label: 'Novidades' },
  { value: 'price_asc', label: 'Menor preço' },
  { value: 'price_desc', label: 'Maior preço' },
  { value: 'name', label: 'Nome (A–Z)' },
];

/** Plural category names, for titles and chips. */
export const CATEGORY_TITLES: Record<CatalogCategory, string> = {
  guitarra: 'Guitarras',
  contrabaixo: 'Contrabaixos',
  violao: 'Violões',
};

/** Category name shown to customers, from the API code. */
export const CATEGORY_LABELS: Record<InstrumentCategoryCode, string> = {
  GUITARRA: 'Guitarra',
  CONTRABAIXO: 'Contrabaixo',
  VIOLAO: 'Violão',
};

/** URL category of an API category code. */
export const CATALOG_CATEGORY_BY_CODE: Record<InstrumentCategoryCode, CatalogCategory> = {
  GUITARRA: 'guitarra',
  CONTRABAIXO: 'contrabaixo',
  VIOLAO: 'violao',
};
