export const PAYMENT_METHODS = ['PIX', 'CARD'] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const PAYMENT_STATUSES = [
  'PENDING',
  'APPROVED',
  'DECLINED',
  'REFUNDED',
  'CANCELED',
] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];
