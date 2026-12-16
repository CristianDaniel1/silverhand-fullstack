import { z } from 'zod';
import type { CatalogFacetsResponseDto } from '../../../application/instruments/dtos/catalog-facets-response.dto.ts';
import { PriceSchema } from '../../shared/schemas/price.schema.ts';

export const CatalogFacetsResponseSchema = z
  .object({
    brands: z.array(z.string()),
    minPrice: PriceSchema,
    maxPrice: PriceSchema,
  })
  .meta({ id: 'CatalogFacets' }) satisfies z.ZodType<CatalogFacetsResponseDto>;
