import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';

/** A line of instruments.seed.json (exported from the server's seed). */
export interface SeedInstrument {
  name: string;
  brand: string;
  slug: string;
  price: number;
  stringNum: number;
  stock: number;
  category: InstrumentCategoryCode;
  image: string;
  isFeatured: boolean;
}
