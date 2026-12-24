import type { ReactNode } from 'react';
import { JohnnyQuote } from '../johnny/JohnnyQuote';

interface AuthSplitLayoutProps {
  /** Johnny's line for this page. */
  johnnyLine: string;
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
}

/**
 * Login layout, inside the store (header and footer stay): a photo with Johnny's line on
 * one side, the form on the other. On small screens only the form shows.
 */
export const AuthSplitLayout = ({
  johnnyLine,
  imageSrc,
  imageAlt,
  children,
}: AuthSplitLayoutProps) => (
  <main className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-0 lg:px-8 lg:py-16 xl:px-0">
    <figure className="relative isolate hidden h-[46rem] overflow-hidden rounded-lg bg-ink lg:block">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 -z-10 size-full object-cover brightness-75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-transparent to-transparent"
      />
      <figcaption className="absolute inset-x-0 bottom-0 p-8">
        <JohnnyQuote line={johnnyLine} surface="dark" />
      </figcaption>
    </figure>
    <div className="mx-auto w-full max-w-md animate-rise lg:max-w-lg lg:px-8">{children}</div>
  </main>
);
