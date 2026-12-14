import { type ReactNode } from 'react';

export const CartList = ({ children }: { children: ReactNode }) => (
  <ul className="cart-h-calc mb-4 flex custom-scroll flex-col overflow-y-auto">{children}</ul>
);
