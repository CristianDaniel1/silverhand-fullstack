import type { IconProps } from '../../interfaces/icon-props.interface';
import { cn } from '../../lib/cn';

export const StopIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={cn('h-6 w-6', className)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
    viewBox="0 0 256 256"
  >
    <path d="M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" />
  </svg>
);
