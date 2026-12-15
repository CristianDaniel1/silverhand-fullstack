import type { Instrument } from '@/shared/interfaces/instrument.interface';

export interface CartItem {
  id: number;
  instrumentId: number;
  quantity: number;
  /** Unit price times quantity, in reais. */
  lineTotal: number;
  instrument: Instrument;
}

export interface Cart {
  id: number;
  items: CartItem[];
  totalItems: number;
  /** Sum of the items, in reais. */
  subtotal: number;
}
