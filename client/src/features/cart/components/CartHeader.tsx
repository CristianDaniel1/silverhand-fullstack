import { CloseIcon } from '@/shared/components/icons/CloseIcon';

interface CartHeaderProps {
  totalItems: number;
  onClose: () => void;
}

export const CartHeader = ({ totalItems, onClose }: CartHeaderProps) => (
  <div className="flex justify-between border-b border-b-secundary/20 py-6">
    <div className="flex items-center gap-3 text-xl font-medium text-secundary">
      <h3>Meu Carrinho</h3>
      {totalItems > 0 && <div className="text-secundary/70">({totalItems})</div>}
    </div>
    <button
      type="button"
      aria-label="Fechar carrinho"
      onClick={onClose}
      className="flex items-center p-1 hover:text-primary"
    >
      <CloseIcon />
    </button>
  </div>
);
