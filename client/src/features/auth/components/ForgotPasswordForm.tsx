import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { TEXT_LINK_CLASSES } from '@/shared/components/ui/styles/link.styles';
import { IS_DEMO } from '@/shared/config/env';
import { demoResetToken } from '@/shared/constants/demo.constants';
import { ROUTES } from '@/shared/constants/routes.constants';
import { cn } from '@/shared/lib/cn';
import { useRequestPasswordReset } from '../hooks/mutations/useRequestPasswordReset';
import { EmailSchema, type EmailFormValues } from '../schemas/login.schema';
import { AuthFormHeader } from './AuthFormHeader';
import { FormAlert } from './FormAlert';

export const ForgotPasswordForm = () => {
  const {
    mutate: requestReset,
    isPending,
    isSuccess,
    error,
    variables: sentEmail,
  } = useRequestPasswordReset();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailFormValues>({
    resolver: zodResolver(EmailSchema),
    defaultValues: { email: '' },
  });

  if (isSuccess) {
    return (
      <div role="status" className="flex flex-col gap-5">
        <AuthFormHeader title="Confira seu e-mail">
          Se existir uma conta para {sentEmail}, enviamos um link para criar uma senha nova. Ele
          vale por 30 minutos.
        </AuthFormHeader>
        {IS_DEMO && sentEmail && (
          <p className="border border-line bg-paper-muted p-4 text-sm text-ink">
            <strong>Modo demo:</strong> não há e-mail de verdade. O link chegaria assim:{' '}
            <Link
              to={`${ROUTES.resetPassword}?token=${encodeURIComponent(demoResetToken(sentEmail))}`}
              className={TEXT_LINK_CLASSES}
            >
              criar uma senha nova
            </Link>
            .
          </p>
        )}
        <Link to={ROUTES.login} className={TEXT_LINK_CLASSES}>
          Voltar para o login
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(({ email }) => requestReset(email))}
      noValidate
      className="flex flex-col gap-5"
    >
      <AuthFormHeader title="Esqueceu a senha?">
        Informe o e-mail da conta e enviamos um link para criar uma nova.
      </AuthFormHeader>
      <FormAlert message={error?.message} />
      <Input
        id="email"
        label="E-mail"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <Button type="submit" size="lg" isLoading={isPending}>
        Enviar link
      </Button>
      <Link to={ROUTES.login} className={cn(TEXT_LINK_CLASSES, 'text-sm')}>
        Lembrei a senha
      </Link>
    </form>
  );
};
