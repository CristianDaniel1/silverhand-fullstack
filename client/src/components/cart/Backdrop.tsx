interface BackdropProps {
  isOpen: boolean;
  onHideBackdrop: () => void;
}

export const Backdrop = ({ isOpen, onHideBackdrop }: BackdropProps) => (
  <div
    className={`${
      !isOpen ? 'hide-backdrop hidden' : 'open-backdrop'
    } cart absolute top-0 left-0 z-55 h-full min-h-full w-full bg-black/60 pb-4`}
    onClick={onHideBackdrop}
  />
);
