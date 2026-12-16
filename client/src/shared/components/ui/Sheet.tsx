import { Dialog, type DialogProps } from './Dialog';

interface SheetProps extends Omit<DialogProps, 'placement'> {
  /** Edge the panel slides from; right by default (cart), left for menus and filters. */
  side?: 'left' | 'right';
}

/** Side panel (cart, mobile menu, mobile filters): a Dialog anchored to one edge. */
export const Sheet = ({ side = 'right', ...props }: SheetProps) => (
  <Dialog placement={side} {...props} />
);
