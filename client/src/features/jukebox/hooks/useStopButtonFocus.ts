import { useEffect, useRef } from 'react';

/**
 * The play button that was clicked disappears once the music starts, and the focus with it:
 * keeps the focus in the panel, on "Parar".
 *
 * @returns Ref of the "Parar" button.
 */
export const useStopButtonFocus = (isPlaying: boolean) => {
  const stopButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const isFocusLost = document.activeElement === document.body;
    if (isPlaying && isFocusLost) stopButtonRef.current?.focus();
  }, [isPlaying]);

  return stopButtonRef;
};
