import { InstrumentEntity } from '../../src/domain/instruments/entities/instrument.entity.ts';
import type { InstrumentProps } from '../../src/domain/instruments/interfaces/instrument-props.interface.ts';
import { Money } from '../../src/domain/shared/value-objects/money.value-object.ts';

export const buildInstrument = (overrides: Partial<InstrumentProps> = {}): InstrumentEntity =>
  new InstrumentEntity({
    id: 1,
    slug: 'guitarra-teste',
    name: 'Guitarra Teste',
    brand: 'Fender',
    description: null,
    legend: null,
    specs: null,
    price: Money.fromDecimal(1000),
    stringNum: 6,
    stock: 5,
    category: 'GUITARRA',
    isFeatured: false,
    images: [],
    rating: { average: 0, count: 0 },
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-01-01'),
    archivedAt: null,
    ...overrides,
  });
