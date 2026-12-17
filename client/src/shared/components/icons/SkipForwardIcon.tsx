import type { IconProps } from '../../interfaces/icon-props.interface';
import { cn } from '../../lib/cn';

export const SkipForwardIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={cn('h-6 w-6', className)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
    viewBox="0 0 256 256"
  >
    <path d="M200,32a8,8,0,0,0-8,8v69.23L72.43,33.88A15.95,15.95,0,0,0,48,47.4V208.6a15.95,15.95,0,0,0,24.43,13.52L192,146.77V216a8,8,0,0,0,16,0V40A8,8,0,0,0,200,32ZM64,207.93V48.05l127.84,80Z" />
  </svg>
);
