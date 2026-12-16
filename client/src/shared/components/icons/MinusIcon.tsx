import type { IconProps } from '../../interfaces/icon-props.interface';
import { cn } from '../../lib/cn';

export const MinusIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={cn('h-6 w-6', className)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
    viewBox="0 0 256 256"
  >
    <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"></path>
  </svg>
);
