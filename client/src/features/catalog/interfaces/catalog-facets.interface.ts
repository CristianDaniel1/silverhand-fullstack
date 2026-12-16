/** What the filters can offer: the brands for sale and the price range, in reais. */
export interface CatalogFacets {
  brands: string[];
  minPrice: number;
  maxPrice: number;
}
