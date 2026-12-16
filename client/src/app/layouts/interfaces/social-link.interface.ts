import type { ComponentType } from 'react';
import type { IconProps } from '@/shared/interfaces/icon-props.interface';

export interface SocialLink {
  href: string;
  label: string;
  icon: ComponentType<IconProps>;
}
