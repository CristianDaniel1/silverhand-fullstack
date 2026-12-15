import { Dialog, type DialogProps } from './Dialog';

type SheetProps = Omit<DialogProps, 'placement'>;

/** Side panel (cart, mobile filters): a Dialog anchored to the right edge. */
export const Sheet = (props: SheetProps) => <Dialog placement="right" {...props} />;
