import { z } from 'zod';

export const ErrorResponseSchema = z
  .object({
    error: z.string().meta({ description: 'Mensagem para o usuário' }),
    code: z
      .string()
      .meta({ description: 'Código estável para tratar o erro', example: 'OUT_OF_STOCK' }),
    details: z
      .array(z.object({ field: z.string(), message: z.string() }))
      .optional()
      .meta({ description: 'Erros por campo (validação)' }),
  })
  .meta({ id: 'Error' });
