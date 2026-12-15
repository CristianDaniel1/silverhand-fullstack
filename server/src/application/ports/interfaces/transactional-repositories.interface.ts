import type { CartRepository } from '../../../domain/carts/repositories/cart.repository.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';

/** Repositories bound to one database transaction. */
export interface TransactionalRepositories {
  instrumentRepository: InstrumentRepository;
  cartRepository: CartRepository;
  orderRepository: OrderRepository;
}
