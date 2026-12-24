import { useEffect, useState } from 'react';
import { useNavigation } from 'react-router';
import { NAVIGATION_FEEDBACK_DELAY_MS } from '../constants/layout.constants';

/** The bar itself. It waits a moment before showing, so quick navigations do not flash it. */
const DelayedProgressBar = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsVisible(true), NAVIGATION_FEEDBACK_DELAY_MS);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <span className="sr-only">Carregando a página</span>
      <span
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left animate-progress bg-ember"
      />
    </>
  );
};

/** Thin bar at the top while the next page loads: the click was heard. */
export const NavigationProgress = () => {
  const { state } = useNavigation();

  return <div role="status">{state !== 'idle' && <DelayedProgressBar />}</div>;
};
