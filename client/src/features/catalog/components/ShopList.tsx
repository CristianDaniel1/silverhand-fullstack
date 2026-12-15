import type { ReactNode } from 'react';

interface ShopListProps {
  children: ReactNode;
}

export const ShopList = ({ children }: ShopListProps) => (
  <section>
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 pb-20 xs:gap-x-4 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
      {children}
    </ul>
  </section>
);
