import { z } from 'zod';
import { onlyDigits } from '@/shared/utils/mask.utils';

const CardSchema = z.object({
  number: z.string().refine((number) => {
    const digitCount = onlyDigits(number).length;
    return digitCount >= 13 && digitCount <= 19;
  }, 'Número do cartão incompleto'),
  holderName: z.string().trim().min(2, 'Informe o nome impresso no cartão').max(60),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Validade no formato MM/AA'),
  cvv: z.string().regex(/^\d{3,4}$/, 'CVV tem 3 ou 4 dígitos'),
});

/** Card and installments, used at checkout and to retry a declined payment. */
export const CardPaymentSchema = z.object({
  method: z.literal('CARD'),
  card: CardSchema,
  installments: z.coerce.number<string>().int().min(1),
});

export const PaymentSchema = z.discriminatedUnion('method', [
  z.object({ method: z.literal('PIX') }),
  CardPaymentSchema,
]);

export type PaymentFormValues = z.input<typeof PaymentSchema>;
export type PaymentFormOutput = z.output<typeof PaymentSchema>;
export type CardPaymentFormValues = z.input<typeof CardPaymentSchema>;
export type CardPaymentFormOutput = z.output<typeof CardPaymentSchema>;
