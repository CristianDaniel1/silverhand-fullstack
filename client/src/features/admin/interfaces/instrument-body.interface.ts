import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';

/** What the API takes to create or update an instrument. */
export interface InstrumentBody {
  name: string;
  brand: string;
  category: InstrumentCategoryCode;
  stringNum: number;
  price: number;
  stock: number;
  isFeatured: boolean;
  description: string | null;
  legend: string | null;
  specs: Record<string, string> | null;
}
