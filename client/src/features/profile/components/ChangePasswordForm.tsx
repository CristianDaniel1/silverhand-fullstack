import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/Button';
import { PasswordInput } from '@/shared/components/ui/PasswordInput';
import { isApiError } from '@/shared/lib/api-error';
import { EMPTY_PASSWORDS } from '../data/change-password-defaults.data';
import { useChangePassword } from '../hooks/mutations/useChangePassword';
import { ChangePasswordSchema, type ChangePasswordFormValues } from '../schemas/profile.schema';

interface ChangePasswordFormProps {
  userId: string;
}

/** New password, confirmed with the current one. */
export const ChangePasswordForm = ({ userId }: ChangePasswordFormProps) => {
  // reset() only works if register() runs on every render, which the React Compiler would skip.
  'use no memo';

  const { mutate: changePassword, isPending } = useChangePassword();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(ChangePasswordSchema),
    defaultValues: EMPTY_PASSWORDS,
  });

  const submitPasswords = ({ currentPassword, newPassword }: ChangePasswordFormValues) =>
    changePassword(
      { id: userId, currentPassword, newPassword },
      {
        onSuccess: () => reset(EMPTY_PASSWORDS),
        onError: (error) => {
          const isWrongPassword = isApiError(error) && error.code === 'INVALID_PASSWORD';
          setError(isWrongPassword ? 'currentPassword' : 'root', {
            message: error.message || 'Não foi possível alterar a senha',
          });
        },
      },
    );

  return (
    <form
      onSubmit={handleSubmit(submitPasswords)}
      noValidate
      className="flex max-w-md flex-col gap-5"
    >
      <PasswordInput
        id="current-password"
        label="Senha atual"
        autoComplete="current-password"
        error={errors.currentPassword?.message}
        {...register('currentPassword')}
      />
      <PasswordInput
        id="new-password"
        label="Nova senha"
        autoComplete="new-password"
        hint="Pelo menos 6 caracteres."
        error={errors.newPassword?.message}
        {...register('newPassword')}
      />
      <PasswordInput
        id="confirm-password"
        label="Confirme a nova senha"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      {errors.root?.message && (
        <p role="alert" className="font-medium text-danger">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" isLoading={isPending} className="self-start">
        Alterar senha
      </Button>
    </form>
  );
};
