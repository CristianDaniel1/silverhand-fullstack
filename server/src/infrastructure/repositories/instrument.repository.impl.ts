import type { CatalogFacets } from '../../domain/instruments/interfaces/catalog-facets.interface.ts';
import type {
  ArchivedFilter,
  InstrumentSort,
} from '../../domain/instruments/constants/instrument.constants.ts';
import type { InstrumentEntity } from '../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentData } from '../../domain/instruments/interfaces/instrument-data.interface.ts';
import type { InstrumentFilters } from '../../domain/instruments/interfaces/instrument-filters.interface.ts';
import type { NewInstrumentImage } from '../../domain/instruments/interfaces/new-instrument-image.interface.ts';
import type { InstrumentRepository } from '../../domain/instruments/repositories/instrument.repository.ts';
import type { Page } from '../../domain/shared/interfaces/page.interface.ts';
import { Money } from '../../domain/shared/value-objects/money.value-object.ts';
import type { PrismaDb } from '../../data/postgres/index.ts';
import { Prisma } from '../../generated/prisma/client.ts';
import { INSTRUMENT_INCLUDE } from '../constants/prisma-includes.constants.ts';
import { InstrumentMapper } from '../mappers/instrument.mapper.ts';
import { MoneyMapper } from '../mappers/money.mapper.ts';

export class InstrumentRepositoryImpl implements InstrumentRepository {
  // `id` breaks ties so pagination is stable (no repeated or skipped items between pages)
  private static readonly ORDER_BY: Record<
    InstrumentSort,
    Prisma.InstrumentOrderByWithRelationInput[]
  > = {
    newest: [{ createdAt: 'desc' }, { id: 'desc' }],
    price_asc: [{ price: 'asc' }, { id: 'asc' }],
    price_desc: [{ price: 'desc' }, { id: 'asc' }],
    name: [{ name: 'asc' }, { id: 'asc' }],
  };

  constructor(private readonly db: PrismaDb) {}

  private static readonly ARCHIVED_WHERE: Record<ArchivedFilter, Prisma.InstrumentWhereInput> = {
    exclude: { archivedAt: null },
    include: {},
    only: { archivedAt: { not: null } },
  };

  private static toWhere(filters: InstrumentFilters): Prisma.InstrumentWhereInput {
    const { minPrice, maxPrice, search } = filters;
    const hasPriceRange = Boolean(minPrice || maxPrice);

    return {
      ...InstrumentRepositoryImpl.ARCHIVED_WHERE[filters.archived],
      ...(filters.category && { category: filters.category }),
      ...(filters.stringNum && { stringNum: filters.stringNum }),
      ...(filters.brand && { brand: { equals: filters.brand, mode: 'insensitive' } }),
      ...(filters.featured !== undefined && { isFeatured: filters.featured }),
      ...(hasPriceRange && {
        price: {
          ...(minPrice && { gte: MoneyMapper.toDecimalString(minPrice) }),
          ...(maxPrice && { lte: MoneyMapper.toDecimalString(maxPrice) }),
        },
      }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { brand: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };
  }

  private static toUpdateData({
    price,
    specs,
    ...data
  }: Partial<InstrumentData>): Prisma.InstrumentUpdateInput {
    return {
      ...data,
      ...(price && { price: MoneyMapper.toDecimalString(price) }),
      // A JSON column needs Prisma.DbNull to be set to SQL NULL
      ...(specs !== undefined && { specs: specs ?? Prisma.DbNull }),
    };
  }

  async findMany(filters: InstrumentFilters): Promise<Page<InstrumentEntity>> {
    const where = InstrumentRepositoryImpl.toWhere(filters);
    const [rows, total] = await Promise.all([
      this.db.instrument.findMany({
        where,
        include: INSTRUMENT_INCLUDE,
        orderBy: InstrumentRepositoryImpl.ORDER_BY[filters.sort],
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
      }),
      this.db.instrument.count({ where }),
    ]);

    return { items: rows.map((row) => InstrumentMapper.toEntity(row)), total };
  }

  async findById(id: number): Promise<InstrumentEntity | null> {
    const row = await this.db.instrument.findUnique({
      where: { id },
      include: INSTRUMENT_INCLUDE,
    });
    return row && InstrumentMapper.toEntity(row);
  }

  async findBySlug(slug: string): Promise<InstrumentEntity | null> {
    const row = await this.db.instrument.findUnique({
      where: { slug },
      include: INSTRUMENT_INCLUDE,
    });
    return row && InstrumentMapper.toEntity(row);
  }

  async findFacets(): Promise<CatalogFacets> {
    const forSale = { archivedAt: null };
    const brandRows = await this.db.instrument.findMany({
      where: forSale,
      select: { brand: true },
      distinct: ['brand'],
      orderBy: { brand: 'asc' },
    });
    const priceRange = await this.db.instrument.aggregate({
      where: forSale,
      _min: { price: true },
      _max: { price: true },
    });
    const { _min: lowest, _max: highest } = priceRange;

    return {
      brands: brandRows.map((row) => row.brand),
      minPrice: lowest.price ? MoneyMapper.fromDecimal(lowest.price) : Money.ZERO,
      maxPrice: highest.price ? MoneyMapper.fromDecimal(highest.price) : Money.ZERO,
    };
  }

  async isNameTaken(name: string, slug: string, exceptId?: number): Promise<boolean> {
    const count = await this.db.instrument.count({
      where: {
        OR: [{ name: { equals: name, mode: 'insensitive' } }, { slug }],
        ...(exceptId && { id: { not: exceptId } }),
      },
    });
    return count > 0;
  }

  async create(data: InstrumentData, images: NewInstrumentImage[]): Promise<InstrumentEntity> {
    const row = await this.db.instrument.create({
      data: {
        ...data,
        price: MoneyMapper.toDecimalString(data.price),
        specs: data.specs ?? Prisma.DbNull,
        images: {
          create: images.map((image, position) => ({ url: image.url, alt: image.alt, position })),
        },
      },
      include: INSTRUMENT_INCLUDE,
    });
    return InstrumentMapper.toEntity(row);
  }

  async update(id: number, data: Partial<InstrumentData>): Promise<InstrumentEntity> {
    const row = await this.db.instrument.update({
      where: { id },
      data: InstrumentRepositoryImpl.toUpdateData(data),
      include: INSTRUMENT_INCLUDE,
    });
    return InstrumentMapper.toEntity(row);
  }

  async addImage(id: number, image: NewInstrumentImage): Promise<InstrumentEntity> {
    const { _max: last } = await this.db.instrumentImage.aggregate({
      where: { instrumentId: id },
      _max: { position: true },
    });
    const position = (last.position ?? -1) + 1;
    await this.db.instrumentImage.create({
      data: { instrumentId: id, url: image.url, alt: image.alt, position },
    });

    const row = await this.db.instrument.findUniqueOrThrow({
      where: { id },
      include: INSTRUMENT_INCLUDE,
    });
    return InstrumentMapper.toEntity(row);
  }

  async removeImage(id: number, imageId: number): Promise<InstrumentEntity> {
    await this.db.instrumentImage.delete({ where: { id: imageId, instrumentId: id } });

    const row = await this.db.instrument.findUniqueOrThrow({
      where: { id },
      include: INSTRUMENT_INCLUDE,
    });
    return InstrumentMapper.toEntity(row);
  }

  async findLowStock(threshold: number, limit: number): Promise<InstrumentEntity[]> {
    const rows = await this.db.instrument.findMany({
      where: { archivedAt: null, stock: { lte: threshold } },
      include: INSTRUMENT_INCLUDE,
      orderBy: [{ stock: 'asc' }, { name: 'asc' }],
      take: limit,
    });
    return rows.map((row) => InstrumentMapper.toEntity(row));
  }

  async setArchived(id: number, archivedAt: Date | null): Promise<InstrumentEntity> {
    const row = await this.db.instrument.update({
      where: { id },
      data: { archivedAt },
      include: INSTRUMENT_INCLUDE,
    });
    return InstrumentMapper.toEntity(row);
  }

  async decrementStock(id: number, quantity: number): Promise<boolean> {
    // A conditional UPDATE: concurrent checkouts cannot both take the last unit.
    const { count } = await this.db.instrument.updateMany({
      where: { id, archivedAt: null, stock: { gte: quantity } },
      data: { stock: { decrement: quantity } },
    });
    return count === 1;
  }

  async incrementStock(id: number, quantity: number): Promise<void> {
    await this.db.instrument.update({ where: { id }, data: { stock: { increment: quantity } } });
  }
}
