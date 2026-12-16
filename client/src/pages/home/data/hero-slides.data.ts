import guitarImage1 from '@/assets/guitar-img-1.webp';
import guitarImage2 from '@/assets/guitar-img-2.webp';
import playingGuitarImage from '@/assets/playing-guitar.webp';
import playingGuitarImage2 from '@/assets/playing-guitar-2.webp';
import type { HeroSlide } from '../interfaces/hero-slide.interface';

/** Hero photos. They are decorative: the text over them carries the message. */
export const HERO_SLIDES: HeroSlide[] = [
  { id: 1, image: playingGuitarImage },
  { id: 2, image: playingGuitarImage2 },
  { id: 3, image: guitarImage1 },
  { id: 4, image: guitarImage2 },
];
