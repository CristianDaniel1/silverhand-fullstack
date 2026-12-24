import { z } from 'zod';
import {
  ARCHIVED_FILTERS,
  INSTRUMENT_SORTS,
} from '../../../domain/instruments/constants/instrument.constants.ts';
import { PaginationQuerySchema } from '../../shared/schemas/pagination.validator.ts';
import { CategorySchema } from './category.validator.ts';

import { MAX_STRINGS } from '../constants/instrument-limits.constants.ts';

export const GetInstrumentsQuerySchema = PaginationQuerySchema.extend({
  category: CategorySchema.optional(),
  stringNum: z.coerce.number().int().positive().max(MAX_STRINGS).optional(),
  brand: z.string().trim().min(1).optional(),
  search: z.string().trim().min(1).optional(),
  minPrice: z.coerce
    .number()
    .nonnegative()
    .optional()
    .meta({ description: 'Preço mínimo em reais' }),
  maxPrice: z.coerce
    .number()
    .nonnegative()
    .optional()
    .meta({ description: 'Preço máximo em reais' }),
  featured: z
    .enum(['true', 'false'])
    .transform((featured) => featured === 'true')
    .optional(),
  sort: z.enum(INSTRUMENT_SORTS).default('newest'),
  archived: z
    .enum(ARCHIVED_FILTERS)
    .default('exclude')
    .meta({ description: 'Arquivados (só admin; para os demais é sempre exclude)' }),
});
