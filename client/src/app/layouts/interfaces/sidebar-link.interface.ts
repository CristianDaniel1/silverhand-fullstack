import type { ComponentType } from 'react';
import type { IconProps } from '@/shared/interfaces/icon-props.interface';

export interface SidebarLink {
  to: string;
  label: string;
  icon: ComponentType<IconProps>;
  /** Active only on this exact path (the dashboard, parent of the other sections). */
  end?: boolean;
}
