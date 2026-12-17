import { Button } from './Button';

interface PaginationProps {
  page: number;
  lastPage: number;
  onPageChange: (page: number) => void;
  /** What the pages hold, for screen readers ("pedidos", "instrumentos"). */
  label: string;
}

/** Previous/next navigation between the pages of a table. Hidden when there is one page. */
export const Pagination = ({ page, lastPage, onPageChange, label }: PaginationProps) => {
  if (lastPage <= 1) return null;

  return (
    <nav aria-label={`Páginas de ${label}`} className="flex items-center justify-between gap-4">
      <Button variant="ghost" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        ← Anterior
      </Button>
      <p className="text-sm text-smoke" aria-live="polite">
        Página {page} de {lastPage}
      </p>
      <Button
        variant="ghost"
        size="sm"
        disabled={page >= lastPage}
        onClick={() => onPageChange(page + 1)}
      >
        Próxima →
      </Button>
    </nav>
  );
};
