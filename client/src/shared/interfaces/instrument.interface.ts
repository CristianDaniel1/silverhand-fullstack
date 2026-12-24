/** Category as stored by the API. */
export type InstrumentCategoryCode = 'GUITARRA' | 'CONTRABAIXO' | 'VIOLAO';

export interface InstrumentImage {
  id: number;
  url: string;
  alt: string | null;
}

/** Rating of an instrument, summed up from its reviews. */
export interface InstrumentRating {
  /** Average with one decimal place; 0 when there are no reviews. */
  average: number;
  count: number;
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
  /** Price in reais when paid with Pix. */
  pixPrice: number;
  /** Interest-free card installments available for one unit. */
  maxInstallments: number;
  stringNum: number;
  stock: number;
  category: InstrumentCategoryCode;
  isFeatured: boolean;
  /** Cover image (first of the gallery). */
  image: string | null;
  images: InstrumentImage[];
  rating: InstrumentRating;
  /** Out of the catalog (only admins see archived instruments). */
  archived: boolean;
}
