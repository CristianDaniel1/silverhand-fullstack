import { create } from 'zustand';
import type { CartDrawerState } from '../interfaces/cart-drawer-state.interface';

/** Whether the cart drawer is open: client state shared by the header button and the drawer. */
export const useCartDrawerStore = create<CartDrawerState>((set) => ({
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  close: () => set({ isOpen: false }),
}));
