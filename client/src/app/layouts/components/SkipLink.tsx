import { CONTENT_ID } from '../constants/layout.constants';

/** First focusable element of a layout: jumps over the header to the page itself. */
export const SkipLink = () => (
  <a
    href={`#${CONTENT_ID}`}
    className="sr-only z-50 bg-ember px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
  >
    Pular para o conteúdo
  </a>
);
