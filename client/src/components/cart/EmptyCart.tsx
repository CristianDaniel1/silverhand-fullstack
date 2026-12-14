import { Link } from 'react-router';
import cartEmpty from '../../assets/emptyCart.webp';
import { useAuth } from '../../hooks/queries/useAuth';

interface EmptyCartProps {
  onCloseCart: () => void;
}

export const EmptyCart = ({ onCloseCart }: EmptyCartProps) => {
  const { isError } = useAuth();

  return (
    <div className="padding-y text-center">
      <h3 className="pb-10 font-merry text-2xl font-medium">Carrinho vazio!</h3>
      <div className="flex items-center justify-center">
        <img
          src={cartEmpty}
          alt="Carrinho vazio"
          className="object-cover"
          width={100}
          height={100}
        />
      </div>
      {isError && (
        <>
          <p className="pt-10 pb-6 text-lg text-balance">
            Faça seu login para preencher o carrinho
          </p>
          <Link
            to="/login"
            onClick={onCloseCart}
            className="text-lg font-medium text-primary duration-200 hover:text-secundary"
          >
            Fazer login
          </Link>
        </>
      )}
    </div>
  );
};
