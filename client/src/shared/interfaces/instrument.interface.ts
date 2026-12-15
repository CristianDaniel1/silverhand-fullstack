/** Category as stored by the API. */
export type InstrumentCategoryCode = 'GUITARRA' | 'CONTRABAIXO' | 'VIOLAO';

export interface InstrumentImage {
  id: number;
  url: string;
  alt: string | null;
}

/** Instrument of the catalog. Used by the catalog, the cart and the orders. */
export interface Instrument {
  id: number;
  slug: string;
  name: string;
  brand: string;
  description: string | null;
  legend: string | null;
  specs: Record<string, string> | null;
  /** Price in reais. */
  price: number;
  stringNum: number;
  stock: number;
  category: InstrumentCategoryCode;
  isFeatured: boolean;
  /** Cover image (first of the gallery). */
  image: string | null;
  images: InstrumentImage[];
}
