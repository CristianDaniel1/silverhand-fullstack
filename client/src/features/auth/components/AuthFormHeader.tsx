import type { ReactNode } from 'react';

interface AuthFormHeaderProps {
  title: string;
  children?: ReactNode;
}

export const AuthFormHeader = ({ title, children }: AuthFormHeaderProps) => (
  <header className="flex flex-col gap-2">
    <h1 className="font-display text-4xl font-bold tracking-tight text-ink">{title}</h1>
    {children && <p className="text-smoke">{children}</p>}
  </header>
);
