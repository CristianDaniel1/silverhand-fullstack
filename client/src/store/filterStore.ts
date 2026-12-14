import { create } from 'zustand';
import type { InstrumentCategory } from '../types';

interface Filter {
  category: InstrumentCategory | null;
  stringNum: number | undefined;

  setCategory: (categ: InstrumentCategory | null) => void;
  setStringNum: (stringNum: number) => void;
  clearFilters: () => void;
}

export const useFilterStore = create<Filter>((set) => ({
  category: null,
  stringNum: undefined,

  setCategory: (categ) => set({ category: categ }),
  setStringNum: (stringNum) => set({ stringNum }),
  clearFilters: () => {
    set({ category: null, stringNum: undefined });
  },
}));
