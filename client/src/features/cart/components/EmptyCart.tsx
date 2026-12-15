import { Link } from 'react-router';
import emptyCartImage from '@/assets/emptyCart.webp';

interface EmptyCartProps {
  /** Visitors are invited to sign in to fill the cart. */
  isGuest: boolean;
  onClose: () => void;
}

export const EmptyCart = ({ isGuest, onClose }: EmptyCartProps) => (
  <div className="padding-y text-center">
    <h3 className="pb-10 font-merry text-2xl font-medium">Carrinho vazio!</h3>
    <div className="flex items-center justify-center">
      <img
        src={emptyCartImage}
        alt="Carrinho vazio"
        className="object-cover"
        width={100}
        height={100}
      />
    </div>
    {isGuest && (
      <>
        <p className="pt-10 pb-6 text-lg text-balance">Faça seu login para preencher o carrinho</p>
        <Link
          to="/login"
          onClick={onClose}
          className="text-lg font-medium text-primary duration-200 hover:text-secundary"
        >
          Fazer login
        </Link>
      </>
    )}
  </div>
);
