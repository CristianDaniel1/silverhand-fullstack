import type { ComponentPropsWithoutRef } from 'react';
import { type ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  bgColor?: boolean;
  className?: string;
} & ComponentPropsWithoutRef<'button'>;

export const Button = ({ children, bgColor, className = '', ...props }: ButtonProps) => (
  <button
    className={`rounded border-2 px-6 py-3 text-center ${
      bgColor
        ? 'border-transparent bg-primary text-secundary active:border-primary active:bg-white active:text-primary sm:hover:border-primary sm:hover:bg-white sm:hover:text-primary sm:active:bg-primary sm:active:text-secundary'
        : 'border-primary text-primary active:bg-primary active:text-secundary sm:hover:border-transparent sm:hover:bg-primary sm:hover:text-secundary sm:active:border-primary sm:active:bg-white sm:active:text-primary'
    } z-[1] font-bold tracking-wider duration-200 ${className}`}
    {...props}
  >
    {children}
  </button>
);
