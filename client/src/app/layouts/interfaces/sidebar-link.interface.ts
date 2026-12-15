import type { ComponentType } from 'react';

export interface SidebarLink {
  /** Path relative to /admin. */
  to: string;
  label: string;
  icon: ComponentType;
}
