import type { InstrumentCategory } from '../../../domain/instruments/constants/instrument.constants.ts';
import type { InstrumentSpecs } from '../../../domain/instruments/interfaces/instrument-specs.interface.ts';
import type { NewInstrumentImage } from '../../../domain/instruments/interfaces/new-instrument-image.interface.ts';

export interface CreateInstrumentDto {
  name: string;
  brand: string;
  description?: string | null;
  legend?: string | null;
  specs?: InstrumentSpecs | null;
  /** Price in reais. */
  price: number;
  stringNum: number;
  stock: number;
  category: InstrumentCategory;
  isFeatured?: boolean;
  images?: NewInstrumentImage[];
}
