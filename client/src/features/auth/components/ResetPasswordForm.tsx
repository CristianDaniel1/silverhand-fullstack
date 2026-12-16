import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/Button';
import { PasswordInput } from '@/shared/components/ui/PasswordInput';
import { useResetPassword } from '../hooks/mutations/useResetPassword';
import { NewPasswordSchema, type NewPasswordFormValues } from '../schemas/login.schema';
import { AuthFormHeader } from './AuthFormHeader';
import { FormAlert } from './FormAlert';

interface ResetPasswordFormProps {
  /** Token from the link sent by e-mail. */
  token: string;
}

export const ResetPasswordForm = ({ token }: ResetPasswordFormProps) => {
  const { mutate: resetPassword, isPending, error } = useResetPassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewPasswordFormValues>({
    resolver: zodResolver(NewPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  return (
    <form
      onSubmit={handleSubmit(({ password }) => resetPassword({ token, newPassword: password }))}
      noValidate
      className="flex flex-col gap-5"
    >
      <AuthFormHeader title="Nova senha">Escolha uma senha que você vai lembrar.</AuthFormHeader>
      <FormAlert message={error?.message} />
      <PasswordInput
        id="password"
        label="Nova senha"
        autoComplete="new-password"
        hint="Pelo menos 6 caracteres."
        error={errors.password?.message}
        {...register('password')}
      />
      <PasswordInput
        id="confirmPassword"
        label="Confirme a nova senha"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      <Button type="submit" size="lg" isLoading={isPending}>
        Salvar nova senha
      </Button>
    </form>
  );
};
