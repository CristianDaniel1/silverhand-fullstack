import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * Scrolls to a section when the URL points to it. The router cannot do it for a section that
 * only gets its final height after its data arrives.
 *
 * @param sectionId - Id of the section, as in the URL hash.
 * @param isReady - Whether the section has its final content.
 * @returns Ref of the section.
 */
export const useScrollToHash = (sectionId: string, isReady: boolean) => {
  const { hash } = useLocation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isReady && hash === `#${sectionId}`) sectionRef.current?.scrollIntoView();
  }, [isReady, hash, sectionId]);

  return sectionRef;
};
