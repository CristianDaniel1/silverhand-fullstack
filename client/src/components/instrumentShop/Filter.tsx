import { useState } from 'react';
import { FadersIcon } from '../icons/FadersIcon.tsx';
import { useFilterStore } from '../../store/filterStore.ts';
import type { InstrumentCategory } from '../../types.ts';
import { categories, categoriesObj, strings } from '../../data.ts';

interface FilterProps {
  currentCateg: InstrumentCategory | null;
  currentStringNum: number | undefined;
}

export const Filter = ({ currentCateg, currentStringNum }: FilterProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const setCategory = useFilterStore((state) => state.setCategory);
  const setStringNum = useFilterStore((state) => state.setStringNum);
  const clearFilters = useFilterStore((state) => state.clearFilters);

  function handleCategoryClick(categ: InstrumentCategory | string) {
    let categFormatted: InstrumentCategory;
    if (categ === 'todas') {
      setCategory(null);
      return;
    }
    if (categ === 'violão') categFormatted = 'violao';
    else categFormatted = categ as InstrumentCategory;

    setCategory(categFormatted);
  }

  function handleStringClick(stringNum: number) {
    setStringNum(stringNum);
  }

  function handleOpenFilter() {
    setIsOpen((prevOpen) => !prevOpen);
  }

  return (
    <div className="relative">
      <div className="flex justify-between pb-3 text-secundary/70">
        <div
          className="w-22 flex cursor-pointer items-center gap-2 font-medium md:cursor-auto"
          onClick={handleOpenFilter}
        >
          <FadersIcon /> Filtros
        </div>
        <div
          onClick={clearFilters}
          className="cursor-pointer px-3 font-medium duration-200 hover:text-primary"
        >
          Limpar Filtros
        </div>
      </div>
      <div
        className={`absolute left-0 top-0 z-10 translate-y-1/2 gap-2 bg-white md:static md:translate-y-0 xl:gap-3 ${
          isOpen ? 'flex-col border border-secundary/10' : 'hidden'
        } text-sm md:flex md:flex-row md:border-none md:text-base`}
      >
        <div className="flex flex-wrap gap-4 border-b px-3 py-2 md:border md:border-secundary/20">
          {categories.map((categ) => (
            <button
              key={categ}
              onClick={() => handleCategoryClick(categ)}
              className={`capitalize tracking-wide duration-200 hover:text-primary ${
                categoriesObj[currentCateg || 'todas'] === categ ? 'text-primary' : 'text-secundary'
              }`}
            >
              {categ}
            </button>
          ))}
        </div>
        <div className="filter-list flex items-center gap-3 px-3 py-2 md:border md:border-secundary/20">
          <div>Cordas</div>
          {strings.map((stringNum) => (
            <button
              key={stringNum}
              onClick={() => handleStringClick(stringNum)}
              className={`flex size-6 items-center justify-center rounded border capitalize tracking-wide duration-200 hover:border-primary hover:text-primary ${
                currentStringNum === stringNum
                  ? 'border-primary text-primary'
                  : 'border-secundary/30 text-secundary'
              }`}
            >
              {stringNum}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
