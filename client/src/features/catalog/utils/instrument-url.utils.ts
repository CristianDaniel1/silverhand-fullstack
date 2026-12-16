import { instrumentRoute } from '@/shared/constants/routes.constants';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { CATALOG_PATH, CATALOG_SEARCH_PARAMS } from '../constants/catalog-url.constants';
import type { CatalogFilters } from '../interfaces/catalog-filters.interface';

/** Path of an instrument page. */
export const instrumentPath = ({ slug }: Pick<Instrument, 'slug'>): string => instrumentRoute(slug);

/**
 * Instrument id from an old product link ("guitarra-fender-stratocaster-42").
 *
 * @returns The id, or undefined when the link has none.
 */
export const instrumentIdFromLegacyParam = (param: string): number | undefined => {
  const id = Number(param.split('-').at(-1));
  return Number.isInteger(id) && id > 0 ? id : undefined;
};

/** Link to the catalog with some filters, such as `catalogPath({ category: 'violao' })`. */
export const catalogPath = (filters: CatalogFilters = {}): string => {
  const searchParams = new URLSearchParams();
  for (const [filterKey, value] of Object.entries(filters)) {
    const paramName = CATALOG_SEARCH_PARAMS[filterKey as keyof typeof CATALOG_SEARCH_PARAMS];
    if (paramName && value !== undefined) searchParams.set(paramName, String(value));
  }

  const query = searchParams.toString();
  return query ? `${CATALOG_PATH}?${query}` : CATALOG_PATH;
};
