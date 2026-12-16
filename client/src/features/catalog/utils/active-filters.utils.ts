import { formatCurrency } from '@/shared/utils/format.utils';
import type { ActiveFilter } from '../interfaces/active-filter.interface';
import type { CatalogFilters } from '../interfaces/catalog-filters.interface';
import { CATEGORY_TITLES } from '../data/catalog-filters.data';

/** Filters in use, as chip labels, in the order of the filter panel. */
export const activeFiltersOf = (filters: CatalogFilters): ActiveFilter[] => {
  const activeFilters: ActiveFilter[] = [];

  if (filters.search) activeFilters.push({ key: 'search', label: `“${filters.search}”` });
  if (filters.category) {
    activeFilters.push({ key: 'category', label: CATEGORY_TITLES[filters.category] });
  }
  if (filters.stringNum) {
    activeFilters.push({ key: 'stringNum', label: `${filters.stringNum} cordas` });
  }
  if (filters.brand) activeFilters.push({ key: 'brand', label: filters.brand });
  if (filters.minPrice) {
    activeFilters.push({
      key: 'minPrice',
      label: `A partir de ${formatCurrency(filters.minPrice)}`,
    });
  }
  if (filters.maxPrice) {
    activeFilters.push({ key: 'maxPrice', label: `Até ${formatCurrency(filters.maxPrice)}` });
  }

  return activeFilters;
};
