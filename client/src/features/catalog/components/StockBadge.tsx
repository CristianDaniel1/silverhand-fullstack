import { Badge } from '@/shared/components/ui/Badge';
import { LOW_STOCK_THRESHOLD } from '../constants/catalog.constants';

interface StockBadgeProps {
  stock: number;
  className?: string;
}

/** "Esgotado" or "Últimas N"; nothing while the stock is comfortable. */
export const StockBadge = ({ stock, className }: StockBadgeProps) => {
  if (stock <= 0) {
    return (
      <Badge tone="danger" className={className}>
        Esgotado
      </Badge>
    );
  }

  if (stock > LOW_STOCK_THRESHOLD) return null;

  return (
    <Badge tone="warning" className={className}>
      {stock === 1 ? 'Última unidade' : `Últimas ${stock}`}
    </Badge>
  );
};
