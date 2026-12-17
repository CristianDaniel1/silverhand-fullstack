import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Dialog } from '@/shared/components/ui/Dialog';
import type { User } from '@/shared/interfaces/user.interface';
import { useChangeUserRole } from '../hooks/mutations/useChangeUserRole';

interface UserRoleButtonProps {
  user: User;
}

/** Promotes a customer to admin, or makes an admin a customer again, after a confirmation. */
export const UserRoleButton = ({ user }: UserRoleButtonProps) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const { mutate: changeRole, isPending } = useChangeUserRole();
  const isAdmin = user.role === 'ADMIN_ROLE';
  const label = isAdmin ? 'Tornar cliente' : 'Promover a admin';

  const confirmChange = () =>
    changeRole(
      { userId: user.id, role: isAdmin ? 'USER_ROLE' : 'ADMIN_ROLE' },
      { onSettled: () => setIsConfirming(false) },
    );

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => setIsConfirming(true)}>
        {label}
      </Button>
      <Dialog
        isOpen={isConfirming}
        onClose={() => setIsConfirming(false)}
        title={`${label}: ${user.name}?`}
        description={
          isAdmin
            ? 'A pessoa perde o acesso ao painel na próxima vez que entrar.'
            : 'A pessoa passa a ver e mudar pedidos, instrumentos e usuários.'
        }
      >
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={() => setIsConfirming(false)}>
            Voltar
          </Button>
          <Button
            variant={isAdmin ? 'danger' : 'primary'}
            isLoading={isPending}
            onClick={confirmChange}
          >
            {label}
          </Button>
        </div>
      </Dialog>
    </>
  );
};
