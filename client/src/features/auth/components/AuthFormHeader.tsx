import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface AuthFormHeaderProps {
  title: string;
  /** "center" is the welcome style of login and sign-up. */
  align?: 'start' | 'center';
  children?: ReactNode;
}

export const AuthFormHeader = ({ title, align = 'start', children }: AuthFormHeaderProps) => {
  const isCentered = align === 'center';

  return (
    <header className={cn('flex flex-col gap-2', isCentered && 'gap-5 pb-4 text-center')}>
      <h1 className="font-display text-4xl text-balance text-ink">{title}</h1>
      {children && <p className={cn(isCentered ? 'text-ink' : 'text-smoke')}>{children}</p>}
    </header>
  );
};
