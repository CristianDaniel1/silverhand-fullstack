import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { InstrumentCategory } from '../constants/instrument.constants.ts';
import type { InstrumentImage } from './instrument-image.interface.ts';
import type { InstrumentRating } from './instrument-rating.interface.ts';
import type { InstrumentSpecs } from './instrument-specs.interface.ts';

export interface InstrumentProps {
  id: number;
  slug: string;
  name: string;
  brand: string;
  description: string | null;
  legend: string | null;
  specs: InstrumentSpecs | null;
  price: Money;
  stringNum: number;
  stock: number;
  category: InstrumentCategory;
  isFeatured: boolean;
  images: InstrumentImage[];
  rating: InstrumentRating;
  createdAt: Date;
  updatedAt: Date;
  archivedAt: Date | null;
}
