import { useEffect, useRef } from 'react';

/**
 * Moves the focus into a panel when it opens and back to what opened it when it closes.
 *
 * @param isOpen - Whether the panel is open.
 * @returns Ref of the element that receives the focus, such as the panel's heading.
 */
export const usePanelFocus = <FocusTarget extends HTMLElement>(isOpen: boolean) => {
  const focusTargetRef = useRef<FocusTarget>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      const { activeElement } = document;
      returnFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
      focusTargetRef.current?.focus();
      return;
    }
    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  }, [isOpen]);

  return focusTargetRef;
};
