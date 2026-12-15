import type { ReactNode } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import type { BadgeTone } from './interfaces/badge.interface';
import { TONE_CLASSES } from './styles/badge.styles';

interface BadgeProps {
  tone?: BadgeTone;
  surface?: Surface;
  className?: string;
  children: ReactNode;
}

/** Short status label. The text itself carries the meaning; color only reinforces it. */
export const Badge = ({ tone = 'neutral', surface = 'light', className, children }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center rounded-control border px-2 py-0.5 text-xs font-semibold tracking-wider uppercase',
      TONE_CLASSES[tone][surface],
      className,
    )}
  >
    {children}
  </span>
);
