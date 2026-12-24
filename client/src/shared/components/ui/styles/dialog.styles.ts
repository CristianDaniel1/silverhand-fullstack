import type { DialogPlacement } from '../interfaces/dialog.interface';

export const PLACEMENT_CLASSES: Record<DialogPlacement, string> = {
  center: 'm-auto w-[min(32rem,calc(100%-2rem))] rounded-control',
  right: 'my-0 mr-0 ml-auto h-dvh max-h-dvh w-[min(34rem,100%)]',
  left: 'my-0 mr-auto ml-0 h-dvh max-h-dvh w-[min(22rem,100%)]',
};
