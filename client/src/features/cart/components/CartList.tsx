import type { ReactNode } from 'react';

interface CartListProps {
  children: ReactNode;
}

export const CartList = ({ children }: CartListProps) => (
  <ul className="cart-h-calc mb-4 flex custom-scroll flex-col overflow-y-auto">{children}</ul>
);
