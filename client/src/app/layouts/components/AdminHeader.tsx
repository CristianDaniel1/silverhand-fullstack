import { Link } from 'react-router';
import { useLogout } from '@/features/auth';
import { Logo } from '@/shared/components/brand/Logo';
import { SignOutIcon } from '@/shared/components/icons/SignOutIcon';
import { Button } from '@/shared/components/ui/Button';
import { ROUTES } from '@/shared/constants/routes.constants';

export const AdminHeader = () => {
  const { mutate: logout, isPending } = useLogout();

  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link to={ROUTES.home} aria-label="SilverHand, voltar para a loja">
            <Logo surface="light" className="h-10" />
          </Link>
          <span className="text-sm font-semibold tracking-widest text-smoke uppercase">Painel</span>
        </div>
        <div className="flex items-center gap-2">
          <Link to={ROUTES.home} className="text-sm font-semibold text-ink hover:text-ember-deep">
            Ver a loja
          </Link>
          <Button variant="ghost" size="sm" isLoading={isPending} onClick={() => logout()}>
            <SignOutIcon className="size-5" /> Sair
          </Button>
        </div>
      </div>
    </header>
  );
};
