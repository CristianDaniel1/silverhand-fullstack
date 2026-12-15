import type { CartRepository } from '../../../domain/carts/repositories/cart.repository.ts';
import type { OrderPricingService } from '../../../domain/orders/services/order-pricing.service.ts';
import type { OrderQuoteDto } from '../dtos/order-quote.dto.ts';
import type { QuoteOrderDto } from '../dtos/quote-order.dto.ts';

export interface QuoteOrderUseCase {
  execute(userId: string, dto: QuoteOrderDto): Promise<OrderQuoteDto>;
}

/** Prices the current cart for a destination and payment method, without placing an order. */
export class QuoteOrder implements QuoteOrderUseCase {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly pricingService: OrderPricingService,
  ) {}

  async execute(userId: string, { zipCode, paymentMethod }: QuoteOrderDto): Promise<OrderQuoteDto> {
    const cart = await this.cartRepository.getOrCreate(userId);
    const pricing = this.pricingService.price(cart.subtotal, zipCode, paymentMethod);

    return { ...pricing, maxInstallments: this.pricingService.maxInstallmentsFor(pricing.total) };
  }
}
