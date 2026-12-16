import { z } from 'zod';
import { onlyDigits } from '@/shared/utils/mask.utils';

export const ShippingSchema = z.object({
  recipientName: z.string().trim().min(4, 'Informe o nome de quem vai receber'),
  zipCode: z
    .string()
    .refine((zipCode) => onlyDigits(zipCode).length === 8, 'CEP precisa ter 8 dígitos'),
  address: z.string().trim().min(5, 'Informe o endereço com número').max(255),
});

export type ShippingFormValues = z.infer<typeof ShippingSchema>;
