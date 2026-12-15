import type { ReactNode } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';

type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger';

interface BadgeProps {
  tone?: BadgeTone;
  surface?: Surface;
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<BadgeTone, Record<Surface, string>> = {
  neutral: { light: 'border-line text-smoke', dark: 'border-stage-raised text-chrome' },
  brand: { light: 'border-ember-deep text-ember-deep', dark: 'border-ember text-ember' },
  success: {
    light: 'border-success text-success',
    dark: 'border-success-bright text-success-bright',
  },
  warning: {
    light: 'border-warning text-warning',
    dark: 'border-warning-bright text-warning-bright',
  },
  danger: { light: 'border-danger text-danger', dark: 'border-danger-bright text-danger-bright' },
};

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
