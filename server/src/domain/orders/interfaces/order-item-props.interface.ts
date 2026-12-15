import type { Money } from '../../shared/value-objects/money.value-object.ts';

export interface OrderItemProps {
  id: number;
  instrumentId: number;
  instrumentName: string;
  instrumentImage: string | null;
  unitPrice: Money;
  quantity: number;
}
