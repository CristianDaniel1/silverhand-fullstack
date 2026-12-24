import { useEffect } from 'react';
import type { RouteObject } from 'react-router';
import { LIKELY_PAGES_DELAY_MS, LIKELY_PATHS } from '../constants/preload.constants';
import { preloadPage } from '../utils/preload-page.utils';

/** Path of the store link under an event, if any (links to other sites do not count). */
const storePathOf = (target: EventTarget | null): string | undefined => {
  const link = target instanceof Element ? target.closest('a') : null;
  return link?.href && link.origin === window.location.origin ? link.pathname : undefined;
};

/**
 * Downloads pages before they are opened, so a click does not wait for their code: the likely
 * ones soon after the store loads, any other when its link is hovered, focused or touched.
 *
 * @param routes - Route tree of the app; keep the same reference between renders.
 */
export const usePagePreload = (routes: RouteObject[]) => {
  useEffect(() => {
    const preloadLinkedPage = ({ target }: Event) => {
      const path = storePathOf(target);
      if (path) void preloadPage(routes, path);
    };

    const intentEvents = ['pointerover', 'focusin', 'touchstart'];
    intentEvents.forEach((eventName) =>
      document.addEventListener(eventName, preloadLinkedPage, { passive: true }),
    );
    const timeoutId = window.setTimeout(
      () => LIKELY_PATHS.forEach((path) => void preloadPage(routes, path)),
      LIKELY_PAGES_DELAY_MS,
    );

    return () => {
      intentEvents.forEach((eventName) =>
        document.removeEventListener(eventName, preloadLinkedPage),
      );
      window.clearTimeout(timeoutId);
    };
  }, [routes]);
};
