import type { ReactNode } from 'react';
import johnnyImage from '../../assets/johnny.webp';
import { JohnnyQuote } from '../../shared/components/johnny/JohnnyQuote';
import { cn } from '../../shared/lib/cn';

interface AuthLayoutProps {
  /** Johnny's line for this page (login, signup, password reset…). */
  johnnyLine: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Layout of the account pages: Johnny and his line on a dark panel, the form on paper.
 * On small screens the image becomes a strip above the form.
 */
export const AuthLayout = ({
  johnnyLine,
  imageSrc = johnnyImage,
  imageAlt = 'Johnny Silverhand',
  className,
  children,
}: AuthLayoutProps) => (
  <main className="grid min-h-dvh bg-paper lg:grid-cols-[1.1fr_1fr]">
    <aside className="relative isolate flex min-h-56 items-end overflow-hidden bg-ink lg:min-h-dvh">
      <img
        src={imageSrc}
        alt={imageAlt}
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover object-[50%_20%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 to-transparent"
      />
      <JohnnyQuote line={johnnyLine} size="lg" className="m-6 md:m-10" />
    </aside>
    <section className={cn('flex items-center justify-center px-6 py-12 md:px-12', className)}>
      <div className="w-full max-w-md animate-rise">{children}</div>
    </section>
  </main>
);
