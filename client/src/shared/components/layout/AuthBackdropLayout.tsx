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
 * store (header and footer stay).
 */
export const AuthBackdropLayout = ({ johnnyLine, imageSrc, children }: AuthBackdropLayoutProps) => (
  <main className="relative isolate flex min-h-[calc(100dvh-6rem)] flex-col items-center justify-center gap-6 overflow-hidden bg-ink px-4 py-12 sm:px-6">
    <img src={imageSrc} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/55" />
    <div className="w-full max-w-xl animate-rise rounded-control bg-paper p-6 shadow-2xl sm:p-10">
      {children}
    </div>
    <JohnnyQuote line={johnnyLine} className="max-w-xl" />
  </main>
);
