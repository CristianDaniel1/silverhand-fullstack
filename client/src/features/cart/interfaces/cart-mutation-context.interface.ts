import type { Cart } from './cart.interface';

/** Cart as it was before an optimistic change, to roll back if the API refuses it. */
export interface CartMutationContext {
  previousCart?: Cart;
}
