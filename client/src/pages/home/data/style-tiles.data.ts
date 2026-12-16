import otherImage from '@/assets/other-img.webp';
import playingGuitarImage from '@/assets/playing-guitar-2.webp';
import samuraiGuitarImage from '@/assets/silverhand-guitar.webp';
import type { StyleTile } from '../interfaces/style-tile.interface';

/** "SilverHand Style" tiles of the home page. */
export const STYLE_TILES: StyleTile[] = [
  { image: samuraiGuitarImage, alt: 'Guitarra Samurai', word: "mokin'", size: 395 },
  { image: playingGuitarImage, alt: 'Guitarra de ilustração', word: 'ilver' },
  { image: otherImage, alt: 'Guitarra de ilustração', word: 'tyle' },
];
