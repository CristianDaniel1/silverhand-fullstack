import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { ShippingDetails } from '../../../domain/orders/interfaces/shipping-details.interface.ts';
import type { OrderPricingService } from '../../../domain/orders/services/order-pricing.service.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';
import type { CreateOrderDto } from '../dtos/create-order.dto.ts';
import type { OrderPaymentService } from '../services/order-payment.service.ts';

export interface CreateOrderUseCase {
  execute(actor: UserEntity, dto: CreateOrderDto): Promise<OrderEntity>;
}

/**
 * Turns the cart into an order. Stock is reserved atomically with the order creation;
 * the payment is started right after (Pix code or card charge).
 */
export class CreateOrder implements CreateOrderUseCase {
  constructor(
    private readonly unitOfWork: UnitOfWork,
    private readonly pricingService: OrderPricingService,
    private readonly paymentService: OrderPaymentService,
  ) {}

  private static cardRequired() {
    return CustomError.badRequest(
      'CARD_REQUIRED',
      'Informe os dados do cartão para pagar com cartão',
    );
  }

  async execute(actor: UserEntity, dto: CreateOrderDto): Promise<OrderEntity> {
    const isCardPayment = dto.paymentMethod === 'CARD';
    if (isCardPayment && !dto.card) throw CreateOrder.cardRequired();

    const shipping: ShippingDetails = {
      recipientName: dto.shipping?.recipientName ?? actor.name,
      zipCode: dto.shipping?.zipCode ?? actor.zipCode,
      address: dto.shipping?.address ?? actor.address,
    };
    const installments = isCardPayment ? (dto.installments ?? 1) : 1;

    const order = await this.unitOfWork.run(
      async ({ cartRepository, instrumentRepository, orderRepository }) => {
        const cart = await cartRepository.getOrCreate(actor.id);
        cart.assertReadyForCheckout();

        const pricing = this.pricingService.price(
          cart.subtotal,
          shipping.zipCode,
          dto.paymentMethod,
        );
        if (isCardPayment) this.pricingService.assertValidInstallments(pricing.total, installments);

        for (const cartItem of cart.items) {
          const { instrument, quantity } = cartItem;
          const isReserved = await instrumentRepository.decrementStock(instrument.id, quantity);
          if (!isReserved) {
            throw CustomError.businessRule('OUT_OF_STOCK', `${instrument.name} acabou de esgotar`);
          }
        }

        const createdOrder = await orderRepository.create({
          userId: actor.id,
          items: cart.items.map((cartItem) => ({
            instrumentId: cartItem.instrument.id,
            instrumentName: cartItem.instrument.name,
            instrumentImage: cartItem.instrument.coverImage,
            unitPrice: cartItem.instrument.price,
            quantity: cartItem.quantity,
          })),
          ...pricing,
          shipping,
          payment: { method: dto.paymentMethod, amount: pricing.total, installments },
        });

        await cartRepository.clear(cart.id);
        return createdOrder;
      },
    );

    if (!isCardPayment) return this.paymentService.startPixCharge(order);
    if (!dto.card) throw CreateOrder.cardRequired();
    return this.paymentService.chargeCard(order, dto.card, installments);
  }
}
