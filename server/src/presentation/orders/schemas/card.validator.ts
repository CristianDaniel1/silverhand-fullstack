import { z } from 'zod';

export const CardSchema = z
  .object({
    number: z
      .string()
      .transform((number) => number.replace(/\D/g, ''))
      .pipe(z.string().min(13).max(19)),
    holderName: z.string().trim().min(2).max(60),
    expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Validade no formato MM/AA'),
    cvv: z.string().regex(/^\d{3,4}$/, 'CVV inválido'),
  })
  .meta({
    id: 'CardInput',
    description: 'Cartão de teste: 4242 4242 4242 4242 é aprovado; 4000 0000 0000 0002 é recusado.',
  });
