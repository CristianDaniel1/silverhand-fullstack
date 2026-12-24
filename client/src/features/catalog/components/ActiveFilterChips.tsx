import type { ActiveFilter } from '../interfaces/active-filter.interface';
import type { CatalogFilterKey } from '../interfaces/catalog-filters.interface';

interface ActiveFilterChipsProps {
  activeFilters: ActiveFilter[];
  onRemove: (filterKey: CatalogFilterKey) => void;
  onClearAll: () => void;
}

export const ActiveFilterChips = ({
  activeFilters,
  onRemove,
  onClearAll,
}: ActiveFilterChipsProps) => {
  if (!activeFilters.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <ul aria-label="Filtros ativos" className="flex min-w-0 flex-wrap gap-2">
        {activeFilters.map((activeFilter) => (
          <li key={activeFilter.key} className="max-w-full">
            <button
              type="button"
              onClick={() => onRemove(activeFilter.key)}
              aria-label={`Remover filtro ${activeFilter.label}`}
              className="inline-flex max-w-full items-center gap-2 rounded-control border border-ink bg-paper px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-ember"
            >
              <span className="truncate">{activeFilter.label}</span>
              <span aria-hidden="true">✕</span>
            </button>
          </li>
        ))}
      </ul>
      {activeFilters.length > 1 && (
        <button
          type="button"
          onClick={onClearAll}
          className="text-sm font-semibold text-ember-deep underline-offset-4 hover:underline"
        >
          Limpar tudo
        </button>
      )}
    </div>
  );
};
