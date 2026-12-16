import type { CloseUpFrame } from '../interfaces/gallery-view.interface';

/**
 * Views built from a single photo (the original store's trick): the whole instrument, then
 * a tilted close-up of the body and one of the headstock. Used while an instrument has only
 * one image; real gallery photos replace them.
 */
export const CLOSE_UP_FRAMES: CloseUpFrame[] = [
  { label: 'inteiro', mainClassName: '', thumbnailClassName: '' },
  {
    label: 'detalhe do corpo',
    mainClassName: 'translate-x-4 -translate-y-4 scale-125 rotate-45',
    thumbnailClassName: 'translate-x-4 -translate-y-4 scale-150 rotate-45',
  },
  {
    label: 'detalhe da cabeça',
    mainClassName: '-translate-x-12 translate-y-80 scale-[2] rotate-12',
    thumbnailClassName: '-translate-x-5 translate-y-20 scale-[3] rotate-12',
  },
];
