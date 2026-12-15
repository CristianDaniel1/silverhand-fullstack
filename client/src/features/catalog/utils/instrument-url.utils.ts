import type { Instrument } from '@/shared/interfaces/instrument.interface';
import type { CatalogCategory } from '../interfaces/catalog-filters.interface';
import { CATALOG_SEARCH_PARAMS, CATALOG_SECTION_ID } from '../constants/catalog-url.constants';

/** Lowercase, accent-free and hyphenated version of a text, for URLs. */
const slugify = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\p{Diacritic}]/gu, '')
    .replace(/[^\p{L}\p{N}\s.-]/gu, '')
    .replace(/\./g, '-')
    .trim()
    .replace(/[\s-]+/g, '-')
    .toLowerCase();

/** Path of an instrument page: the name for people and search engines, the id at the end. */
export const instrumentPath = ({ id, name }: Pick<Instrument, 'id' | 'name'>): string =>
  `/instrumentos-de-cordas/${slugify(`${name}-${id}`)}`;

/**
 * Instrument id from the route parameter built by `instrumentPath`.
 *
 * @param param - Such as "guitarra-fender-stratocaster-42".
 * @returns The id, or NaN when the parameter has none.
 */
export const instrumentIdFromParam = (param: string): number => Number(param.split('-').at(-1));

/** Link to the catalog filtered by a category, scrolled to the product list. */
export const categoryCatalogPath = (category: CatalogCategory) =>
  `/?${CATALOG_SEARCH_PARAMS.category}=${category}#${CATALOG_SECTION_ID}`;
