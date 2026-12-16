export interface StyleTile {
  image: string;
  alt: string;
  /** Word revealed on hover, after the red "S". */
  word: string;
  /** Intrinsic size in pixels, when known. */
  size?: number;
}
