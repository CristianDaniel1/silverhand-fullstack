import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { InstrumentCategory } from '../constants/instrument.constants.ts';
import type { InstrumentSpecs } from './instrument-specs.interface.ts';

/** Editable fields of an instrument, as written to the repository. */
export interface InstrumentData {
  slug: string;
  name: string;
  brand: string;
  description?: string | null;
  legend?: string | null;
  specs?: InstrumentSpecs | null;
  price: Money;
  stringNum: number;
  stock: number;
  category: InstrumentCategory;
  isFeatured?: boolean;
}
