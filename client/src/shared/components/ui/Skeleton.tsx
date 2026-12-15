import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';

interface SkeletonProps {
  surface?: Surface;
  className?: string;
}

/** Placeholder block while content loads. Size it with `className`. */
export const Skeleton = ({ surface = 'light', className }: SkeletonProps) => (
  <div
    aria-hidden="true"
    className={cn(
      'animate-pulse rounded-control',
      surface === 'dark' ? 'bg-stage-raised' : 'bg-paper-muted',
      className,
    )}
  />
);
