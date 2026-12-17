import { z } from 'zod';
import { IdNumberParamsSchema } from '../../shared/schemas/id-number.validator.ts';

export const IdOrSlugParamsSchema = z.object({
  idOrSlug: z
    .string()
    .min(1)
    .meta({ description: 'Id numérico ou slug', example: 'guitarra-fender-stratocaster' }),
});

export const InstrumentImageParamsSchema = IdNumberParamsSchema.extend({
  imageId: z.coerce.number().int().positive(),
});
