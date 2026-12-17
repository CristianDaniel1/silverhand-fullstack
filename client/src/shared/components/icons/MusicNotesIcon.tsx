import type { IconProps } from '../../interfaces/icon-props.interface';
import { cn } from '../../lib/cn';

export const MusicNotesIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={cn('h-6 w-6', className)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
    viewBox="0 0 256 256"
  >
    <path d="M212.92,17.71a7.89,7.89,0,0,0-6.86-1.46l-128,32A8,8,0,0,0,72,56V166.1A36,36,0,1,0,88,196V102.25l112-28V134.1A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.71ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,85.75V62.25l112-28v23.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z" />
  </svg>
);
