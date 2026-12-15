import { useState } from 'react';
import { FadersIcon } from '@/shared/components/icons/FadersIcon';
import { cn } from '@/shared/lib/cn';
import { CATEGORY_OPTIONS, STRING_NUM_OPTIONS } from '../data/catalog-filters.data';
import type { CatalogCategory, CatalogFilters } from '../interfaces/catalog-filters.interface';

interface FilterProps {
  filters: CatalogFilters;
  onCategoryChange: (category?: CatalogCategory) => void;
  onStringNumChange: (stringNum: number) => void;
  onClear: () => void;
}

export const Filter = ({ filters, onCategoryChange, onStringNumChange, onClear }: FilterProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div className="flex justify-between pb-3 text-secundary/70">
        <button
          type="button"
          aria-expanded={isOpen}
          className="flex w-22 items-center gap-2 font-medium md:cursor-auto"
          onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        >
          <FadersIcon /> Filtros
        </button>
        <button
          type="button"
          onClick={onClear}
          className="px-3 font-medium duration-200 hover:text-primary"
        >
          Limpar Filtros
        </button>
      </div>
      <div
        className={cn(
          'absolute top-0 left-0 z-10 translate-y-1/2 gap-2 bg-white text-sm md:static md:flex md:translate-y-0 md:flex-row md:border-none md:text-base xl:gap-3',
          isOpen ? 'flex-col border border-secundary/10' : 'hidden',
        )}
      >
        <div className="flex flex-wrap gap-4 border-b px-3 py-2 md:border md:border-secundary/20">
          {CATEGORY_OPTIONS.map((categoryOption) => (
            <button
              key={categoryOption.label}
              type="button"
              aria-pressed={filters.category === categoryOption.value}
              onClick={() => onCategoryChange(categoryOption.value)}
              className={cn(
                'tracking-wide capitalize duration-200 hover:text-primary',
                filters.category === categoryOption.value ? 'text-primary' : 'text-secundary',
              )}
            >
              {categoryOption.label}
            </button>
          ))}
        </div>
        <div className="filter-list flex items-center gap-3 px-3 py-2 md:border md:border-secundary/20">
          <div>Cordas</div>
          {STRING_NUM_OPTIONS.map((stringNum) => (
            <button
              key={stringNum}
              type="button"
              aria-pressed={filters.stringNum === stringNum}
              onClick={() => onStringNumChange(stringNum)}
              className={cn(
                'flex size-6 items-center justify-center rounded border tracking-wide capitalize duration-200 hover:border-primary hover:text-primary',
                filters.stringNum === stringNum
                  ? 'border-primary text-primary'
                  : 'border-secundary/30 text-secundary',
              )}
            >
              {stringNum}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
