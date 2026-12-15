import { z } from 'zod';

export const IdOrSlugParamsSchema = z.object({
  idOrSlug: z
    .string()
    .min(1)
    .meta({ description: 'Id numérico ou slug', example: 'guitarra-fender-stratocaster' }),
});
