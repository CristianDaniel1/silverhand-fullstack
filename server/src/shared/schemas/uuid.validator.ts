import { z } from 'zod';

export const UuidSchema = z.object({
  params: z.object({
    id: z.uuid('UUID inválido. Deve estar no formato padrão'),
  }),
});
