import { Button } from '@/shared/components/ui/Button';
import { DEMO_ACCOUNT } from '@/shared/constants/demo.constants';

interface DemoAccountNoticeProps {
  onSignIn: () => void;
  isPending: boolean;
}

/** Demo mode only: the account to use, and a one-click way in. */
export const DemoAccountNotice = ({ onSignIn, isPending }: DemoAccountNoticeProps) => (
  <aside
    aria-label="Conta da demonstração"
    className="flex flex-col gap-3 border border-line bg-paper-muted p-4 text-sm"
  >
    <p className="text-ink">
      <strong>Modo demo:</strong> entre com <strong>{DEMO_ACCOUNT.email}</strong> e a senha{' '}
      <strong>{DEMO_ACCOUNT.password}</strong>. A conta é de admin, então abre também o painel.
    </p>
    <Button variant="secondary" isLoading={isPending} onClick={onSignIn}>
      Entrar na conta demo
    </Button>
  </aside>
);
