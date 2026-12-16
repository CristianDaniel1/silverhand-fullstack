import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface InstrumentGridProps {
  className?: string;
  children: ReactNode;
}

export const InstrumentGrid = ({ className, children }: InstrumentGridProps) => (
  <ul className={cn('grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4', className)}>
    {children}
  </ul>
);
