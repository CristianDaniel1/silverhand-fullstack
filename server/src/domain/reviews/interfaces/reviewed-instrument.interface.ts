/** The instrument a review is about, as a customer's list of reviews shows it. */
export interface ReviewedInstrument {
  id: number;
  slug: string;
  name: string;
  /** Cover image (first of the gallery). */
  image: string | null;
}
