import type { OrderQuoteDto } from './order-quote.dto.ts';

/** Prices of the current cart, in reais. */
export class OrderQuoteResponseDto {
  private constructor(
    public readonly subtotal: number,
    public readonly shippingCost: number,
    public readonly discount: number,
    public readonly total: number,
    public readonly maxInstallments: number,
  ) {}

  static fromQuote(quote: OrderQuoteDto): OrderQuoteResponseDto {
    return new OrderQuoteResponseDto(
      quote.subtotal.toDecimal(),
      quote.shippingCost.toDecimal(),
      quote.discount.toDecimal(),
      quote.total.toDecimal(),
      quote.maxInstallments,
    );
  }
}
