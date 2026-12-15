import type { InstrumentEntity } from '../../instruments/entities/instrument.entity.ts';
import { CustomError } from '../../shared/errors/custom.error.ts';
import { Money } from '../../shared/value-objects/money.value-object.ts';
import { MAX_QUANTITY_PER_ITEM } from '../constants/cart.constants.ts';
import { CartItemEntity } from './cart-item.entity.ts';

/** Shopping cart of a user (aggregate root). Enforces quantity limits and stock on every change. */
export class CartEntity {
  constructor(
    public readonly id: number,
    public readonly userId: string,
    private readonly cartItems: CartItemEntity[],
  ) {}

  private static assertValidQuantity(quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw CustomError.badRequest(
        'INVALID_QUANTITY',
        'A quantidade deve ser um número inteiro maior que zero',
      );
    }

    if (quantity > MAX_QUANTITY_PER_ITEM) {
      throw CustomError.businessRule(
        'QUANTITY_LIMIT',
        `Limite de ${MAX_QUANTITY_PER_ITEM} unidades por instrumento`,
      );
    }
  }

  get items(): readonly CartItemEntity[] {
    return this.cartItems;
  }

  get isEmpty(): boolean {
    return !this.cartItems.length;
  }

  get totalItems(): number {
    return this.cartItems.reduce((total, cartItem) => total + cartItem.quantity, 0);
  }

  get subtotal(): Money {
    return Money.sum(this.cartItems.map((cartItem) => cartItem.total));
  }

  /**
   * Adds units of an instrument, merging with an existing item.
   *
   * @returns The added or updated item.
   */
  add(instrument: InstrumentEntity, quantity = 1): CartItemEntity {
    const existingItem = this.cartItems.find(
      (cartItem) => cartItem.instrument.id === instrument.id,
    );
    const nextQuantity = (existingItem?.quantity ?? 0) + quantity;

    CartEntity.assertValidQuantity(quantity);
    CartEntity.assertValidQuantity(nextQuantity);
    instrument.assertPurchasable(nextQuantity);

    if (existingItem) {
      existingItem.quantity = nextQuantity;
      return existingItem;
    }

    const cartItem = new CartItemEntity(instrument, quantity);
    this.cartItems.push(cartItem);
    return cartItem;
  }

  /** Sets the quantity of an item (absolute value, not a delta). */
  changeQuantity(itemId: number, quantity: number): CartItemEntity {
    const cartItem = this.findItem(itemId);

    CartEntity.assertValidQuantity(quantity);
    cartItem.instrument.assertPurchasable(quantity);

    cartItem.quantity = quantity;
    return cartItem;
  }

  remove(itemId: number): CartItemEntity {
    const cartItem = this.findItem(itemId);
    this.cartItems.splice(this.cartItems.indexOf(cartItem), 1);
    return cartItem;
  }

  /** Validates that every item can still be bought, right before checkout. */
  assertReadyForCheckout() {
    if (this.isEmpty) throw CustomError.businessRule('EMPTY_CART', 'O carrinho está vazio');

    for (const cartItem of this.cartItems) cartItem.instrument.assertPurchasable(cartItem.quantity);
  }

  private findItem(itemId: number): CartItemEntity {
    const cartItem = this.cartItems.find((item) => item.id === itemId);
    if (!cartItem) {
      throw CustomError.notFound('CART_ITEM_NOT_FOUND', 'Item não encontrado no carrinho');
    }
    return cartItem;
  }
}
