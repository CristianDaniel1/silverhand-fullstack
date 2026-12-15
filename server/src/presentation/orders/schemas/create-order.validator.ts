import { z } from 'zod';
import { PAYMENT_METHODS } from '../../../domain/payments/constants/payment.constants.ts';
import { UserFieldsSchema } from '../../users/schemas/user-fields.validator.ts';
import { CardSchema } from './card.validator.ts';

export const CreateOrderSchema = z
  .object({
    paymentMethod: z.enum(PAYMENT_METHODS),
    installments: z.number().int().min(1).optional(),
    card: CardSchema.optional(),
    shipping: z
      .object({
        recipientName: UserFieldsSchema.name,
        zipCode: UserFieldsSchema.zipCode,
        address: UserFieldsSchema.address,
      })
      .partial()
      .optional()
      .meta({ description: 'Por padrão, nome e endereço do perfil' }),
  })
  .meta({ id: 'CreateOrderInput' });
