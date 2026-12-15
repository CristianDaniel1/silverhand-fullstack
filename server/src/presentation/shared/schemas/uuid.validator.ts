import { z } from 'zod';

export const UuidParamsSchema = z.object({
  id: z.uuid('UUID inválido. Deve estar no formato padrão'),
});
