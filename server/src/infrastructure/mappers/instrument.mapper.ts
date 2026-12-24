import { InstrumentEntity } from '../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentSpecs } from '../../domain/instruments/interfaces/instrument-specs.interface.ts';
import type { InstrumentRow } from '../interfaces/prisma-rows.interface.ts';
import { MoneyMapper } from './money.mapper.ts';

export class InstrumentMapper {
  static toEntity(row: InstrumentRow): InstrumentEntity {
    return new InstrumentEntity({
      id: row.id,
      slug: row.slug,
      name: row.name,
      brand: row.brand,
      description: row.description,
      legend: row.legend,
      specs: row.specs as InstrumentSpecs | null,
      price: MoneyMapper.fromDecimal(row.price),
      stringNum: row.stringNum,
      stock: row.stock,
      category: row.category,
      isFeatured: row.isFeatured,
      images: row.images.map((image) => ({
        id: image.id,
        url: image.url,
        alt: image.alt,
        position: image.position,
      })),
      rating: { average: row.ratingAverage.toNumber(), count: row.reviewCount },
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      archivedAt: row.archivedAt,
    });
  }
}
