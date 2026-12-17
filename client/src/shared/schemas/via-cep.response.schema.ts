import * as z from 'zod/mini';

/** ViaCEP answer: the address, or `{ erro: true }` for an unknown CEP. */
export const ViaCepResponseSchema = z.union([
  z.object({ erro: z.union([z.literal(true), z.literal('true')]) }),
  z.object({
    logradouro: z.string(),
    bairro: z.string(),
    localidade: z.string(),
    uf: z.string(),
  }),
]);
