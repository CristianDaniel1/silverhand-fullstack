import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { ShippingDetails } from '../../../domain/orders/interfaces/shipping-details.interface.ts';
import type { OrderPricingService } from '../../../domain/orders/services/order-pricing.service.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { ErrorReporter } from '../../ports/error-reporter.port.ts';
import type { CardDetails } from '../../ports/interfaces/card-details.interface.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';
import type { CreateOrderDto } from '../dtos/create-order.dto.ts';
import type { OrderPaymentService } from '../services/order-payment.service.ts';
import { sortByInstrument } from '../utils/sort-by-instrument.util.ts';

export interface CreateOrderUseCase {
  execute(actor: UserEntity, dto: CreateOrderDto): Promise<OrderEntity>;
}

/**
 * Turns the cart into an order, once: the cart stays locked meanwhile, so a repeated request
 * finds it empty. Stock and Pix code are part of the same transaction; a card is charged right after.
 */
export class CreateOrder implements CreateOrderUseCase {
  constructor(
    private readonly unitOfWork: UnitOfWork,
    private readonly pricingService: OrderPricingService,
    private readonly paymentService: OrderPaymentService,
    private readonly errorReporter: ErrorReporter,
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
        const cart = await cartRepository.getOrCreateForUpdate(actor.id);
        cart.assertReadyForCheckout();

        const pricing = this.pricingService.price(
          cart.subtotal,
          shipping.zipCode,
          dto.paymentMethod,
        );
        if (isCardPayment) this.pricingService.assertValidInstallments(pricing.total, installments);

        const orderItems = cart.items.map((cartItem) => ({
          instrumentId: cartItem.instrument.id,
          instrumentName: cartItem.instrument.name,
          instrumentImage: cartItem.instrument.coverImage,
          unitPrice: cartItem.instrument.price,
          quantity: cartItem.quantity,
        }));

        for (const { instrumentId, instrumentName, quantity } of sortByInstrument(orderItems)) {
          const isReserved = await instrumentRepository.decrementStock(instrumentId, quantity);
          if (!isReserved) {
            throw CustomError.businessRule('OUT_OF_STOCK', `${instrumentName} acabou de esgotar`);
          }
        }

        const createdOrder = await orderRepository.create({
          userId: actor.id,
          items: orderItems,
          ...pricing,
          shipping,
          payment: { method: dto.paymentMethod, amount: pricing.total, installments },
        });

        await cartRepository.clear(cart.id);
        if (isCardPayment) return createdOrder;
        return this.paymentService.startPixCharge(createdOrder, orderRepository);
      },
    );

    if (!isCardPayment || !dto.card) return order;
    return this.chargeCard(order, dto.card, installments);
  }

  /** The order already exists, so a gateway failure counts as a declined card, open to a retry. */
  private async chargeCard(
    order: OrderEntity,
    card: CardDetails,
    installments: number,
  ): Promise<OrderEntity> {
    try {
      return await this.paymentService.chargeCard(order, card, installments);
    } catch (error) {
      if (error instanceof CustomError) throw error;

      this.errorReporter.report('orders: charge card', error);
      return this.paymentService.recordDecline(order.id);
    }
  }
}
