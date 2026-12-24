import type { ReactNode } from 'react';
import { JohnnyQuote } from '../johnny/JohnnyQuote';

interface AuthBackdropLayoutProps {
  /** Johnny's line for this page, shown under the card. */
  johnnyLine: string;
  /** Photo behind the card (decorative). */
  imageSrc: string;
  children: ReactNode;
}

/**
 * Sign-up and password pages: the form in a centered card over a full photo, inside the
 * store (header and footer stay). The photo is pinned to the viewport at full brightness,
 * as in the original sign-up page; as a fixed background it never covers the footer.
 */
export const AuthBackdropLayout = ({ johnnyLine, imageSrc, children }: AuthBackdropLayoutProps) => (
  <main
    style={{ backgroundImage: `url(${imageSrc})` }}
    className="flex min-h-[calc(100dvh-6rem)] flex-col items-center justify-center gap-6 bg-ink bg-cover bg-fixed bg-center px-4 py-12 sm:px-6"
  >
    <div className="w-full max-w-2xl animate-rise rounded-control bg-paper p-6 shadow-2xl sm:p-12">
      {children}
    </div>
    <JohnnyQuote line={johnnyLine} surface="dark" className="max-w-2xl" />
  </main>
);
