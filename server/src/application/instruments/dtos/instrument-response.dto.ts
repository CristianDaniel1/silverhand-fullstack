import type { InstrumentCategory } from '../../../domain/instruments/constants/instrument.constants.ts';
import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentSpecs } from '../../../domain/instruments/interfaces/instrument-specs.interface.ts';
import { OrderPricingService } from '../../../domain/orders/services/order-pricing.service.ts';
import type { InstrumentRating } from '../../../domain/instruments/interfaces/instrument-rating.interface.ts';
import { InstrumentImageResponseDto } from './instrument-image-response.dto.ts';

// Stateless domain rules, shared by every response.
const PRICING = new OrderPricingService();

export class InstrumentResponseDto {
  private constructor(
    public readonly id: number,
    public readonly slug: string,
    public readonly name: string,
    public readonly brand: string,
    public readonly description: string | null,
    public readonly legend: string | null,
    public readonly specs: InstrumentSpecs | null,
    /** Price in reais. */
    public readonly price: number,
    /** Price in reais when paid with Pix. */
    public readonly pixPrice: number,
    /** Interest-free card installments available for one unit. */
    public readonly maxInstallments: number,
    public readonly stringNum: number,
    public readonly stock: number,
    public readonly category: InstrumentCategory,
    public readonly isFeatured: boolean,
    /** Cover image (first of the gallery). */
    public readonly image: string | null,
    public readonly images: InstrumentImageResponseDto[],
    /** Average of the reviews and how many there are. */
    public readonly rating: InstrumentRating,
    public readonly archived: boolean,
    public readonly createdAt: string,
  ) {}

  static fromEntity(instrument: InstrumentEntity): InstrumentResponseDto {
    return new InstrumentResponseDto(
      instrument.id,
      instrument.slug,
      instrument.name,
      instrument.brand,
      instrument.description,
      instrument.legend,
      instrument.specs,
      instrument.price.toDecimal(),
      PRICING.pixPriceOf(instrument.price).toDecimal(),
      PRICING.maxInstallmentsFor(instrument.price),
      instrument.stringNum,
      instrument.stock,
      instrument.category,
      instrument.isFeatured,
      instrument.coverImage,
      instrument.images.map((image) => InstrumentImageResponseDto.fromImage(image)),
      { ...instrument.rating },
      instrument.isArchived,
      instrument.createdAt.toISOString(),
    );
  }
}
