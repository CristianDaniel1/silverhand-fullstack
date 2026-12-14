import { type ReactNode } from 'react';

export const CartList = ({ children }: { children: ReactNode }) => (
  <ul className="custom-scroll cart-h-calc mb-4 flex flex-col overflow-y-auto">{children}</ul>
);
