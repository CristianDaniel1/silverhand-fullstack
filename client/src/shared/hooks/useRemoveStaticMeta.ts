import { useEffect } from 'react';

/**
 * index.html carries a title, a description and Open Graph tags for link previews, which do not
 * run JavaScript. Once a page renders its own, the static ones would be duplicates.
 */
export const useRemoveStaticMeta = () => {
  useEffect(() => {
    document.head.querySelectorAll('[data-static-meta]').forEach((tag) => tag.remove());
  }, []);
};
