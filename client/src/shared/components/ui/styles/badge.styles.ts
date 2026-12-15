import type { Surface } from '../../../interfaces/surface.interface';
import type { BadgeTone } from '../interfaces/badge.interface';

export const TONE_CLASSES: Record<BadgeTone, Record<Surface, string>> = {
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
