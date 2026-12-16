import type { Money } from '../../shared/value-objects/money.value-object.ts';

/** What the catalog filters can offer: the brands for sale and the price range. */
export interface CatalogFacets {
  brands: string[];
  minPrice: Money;
  maxPrice: Money;
}
