import type { CheckoutStep } from '../interfaces/checkout.interface';

export const CHECKOUT_STEPS: CheckoutStep[] = [
  { id: 'entrega', label: 'Entrega' },
  { id: 'pagamento', label: 'Pagamento' },
  { id: 'revisao', label: 'Revisão' },
];
