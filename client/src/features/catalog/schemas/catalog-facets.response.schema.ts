import { z } from 'zod';
import type { CatalogFacets } from '../interfaces/catalog-facets.interface';

export const CatalogFacetsSchema: z.ZodType<CatalogFacets> = z.object({
  brands: z.array(z.string()),
  minPrice: z.number(),
  maxPrice: z.number(),
});
