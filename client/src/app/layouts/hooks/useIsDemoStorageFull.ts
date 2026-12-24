import { useEffect, useState } from 'react';
import { DEMO_STORAGE_FULL_EVENT } from '@/shared/constants/demo.constants';

/** Whether the demo's latest changes could not be saved in the browser. */
export const useIsDemoStorageFull = () => {
  const [isStorageFull, setIsStorageFull] = useState(false);

  useEffect(() => {
    const handleStorageFull = (event: Event) => {
      if (event instanceof CustomEvent) setIsStorageFull(event.detail === true);
    };
    window.addEventListener(DEMO_STORAGE_FULL_EVENT, handleStorageFull);
    return () => window.removeEventListener(DEMO_STORAGE_FULL_EVENT, handleStorageFull);
  }, []);

  return isStorageFull;
};
