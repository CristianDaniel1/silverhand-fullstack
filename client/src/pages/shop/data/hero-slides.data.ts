import guitarImage1 from '@/assets/guitar-img-1.webp';
import guitarImage2 from '@/assets/guitar-img-2.webp';
import playingGuitarImage from '@/assets/playing-guitar.webp';
import playingGuitarImage2 from '@/assets/playing-guitar-2.webp';
import type { HeroSlide } from '../interfaces/hero-slide.interface';

export const HERO_SLIDES: HeroSlide[] = [
  { id: 1, image: playingGuitarImage, alt: 'Primeira imagem do slide' },
  { id: 2, image: playingGuitarImage2, alt: 'Segunda imagem do slide' },
  { id: 3, image: guitarImage1, alt: 'Terceira imagem do slide' },
  { id: 4, image: guitarImage2, alt: 'Quarta imagem do slide' },
];
