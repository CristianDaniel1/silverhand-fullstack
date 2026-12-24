import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface InstrumentGridProps {
  className?: string;
  children: ReactNode;
}

/** Card grid: up to 3 columns, so the photos stay big; pass a class for denser rows. */
export const InstrumentGrid = ({ className, children }: InstrumentGridProps) => (
  <ul className={cn('grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-6', className)}>
    {children}
  </ul>
);
