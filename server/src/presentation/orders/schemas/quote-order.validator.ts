import { z } from 'zod';
import { PAYMENT_METHODS } from '../../../domain/payments/constants/payment.constants.ts';
import { UserFieldsSchema } from '../../users/schemas/user-fields.validator.ts';

export const QuoteOrderQuerySchema = z.object({
  zipCode: UserFieldsSchema.zipCode,
  paymentMethod: z.enum(PAYMENT_METHODS),
});
