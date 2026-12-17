import * as z from 'zod/mini';
import type { CatalogFacets } from '../interfaces/catalog-facets.interface';

export const CatalogFacetsSchema: z.ZodMiniType<CatalogFacets> = z.object({
  brands: z.array(z.string()),
  minPrice: z.number(),
  maxPrice: z.number(),
});
