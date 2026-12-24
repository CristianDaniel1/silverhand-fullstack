import { z } from 'zod';
import { UserFieldsSchema } from '@/shared/schemas/user-fields.schema';

export const ShippingSchema = z.object({
  recipientName: z.string().trim().min(4, 'Informe o nome de quem vai receber'),
  zipCode: UserFieldsSchema.zipCode,
  address: UserFieldsSchema.address,
});

export type ShippingFormValues = z.infer<typeof ShippingSchema>;
