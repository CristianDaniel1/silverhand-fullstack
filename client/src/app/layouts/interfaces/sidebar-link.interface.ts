import type { ComponentType } from 'react';
import type { IconProps } from '@/shared/interfaces/icon-props.interface';

export interface SidebarLink {
  /** Path relative to /admin. */
  to: string;
  label: string;
  icon: ComponentType<IconProps>;
}
