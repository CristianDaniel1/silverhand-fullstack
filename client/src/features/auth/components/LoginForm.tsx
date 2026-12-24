import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { PasswordInput } from '@/shared/components/ui/PasswordInput';
import { TEXT_LINK_CLASSES } from '@/shared/components/ui/styles/link.styles';
import { IS_DEMO } from '@/shared/config/env';
import { DEMO_ACCOUNT } from '@/shared/constants/demo.constants';
import { ROUTES } from '@/shared/constants/routes.constants';
import { cn } from '@/shared/lib/cn';
import { useLogin } from '../hooks/mutations/useLogin';
import { LoginSchema, type LoginFormValues } from '../schemas/login.schema';
import { AuthFormHeader } from './AuthFormHeader';
import { DemoAccountNotice } from './DemoAccountNotice';
import { FormAlert } from './FormAlert';

export const LoginForm = () => {
  const { mutate: login, isPending, error } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: '', password: '' },
  });

  return (
    <form
      onSubmit={handleSubmit((credentials) => login(credentials))}
      noValidate
      className="flex flex-col gap-5"
    >
      <AuthFormHeader title="Bem-vindo(a) de volta!" align="center">
        Entre na sua conta e aproveite todos os instrumentos no puro estilo rock!
      </AuthFormHeader>
      <FormAlert message={error?.message} />
      {IS_DEMO && (
        <DemoAccountNotice
          isPending={isPending}
          onSignIn={() => login({ email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password })}
        />
      )}
      <Input
        id="email"
        label="E-mail"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <PasswordInput
        id="password"
        label="Senha"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <Link to={ROUTES.forgotPassword} className={cn(TEXT_LINK_CLASSES, 'self-end text-sm')}>
        Esqueci minha senha
      </Link>
      <Button type="submit" size="lg" isLoading={isPending}>
        Entrar
      </Button>
      <p className="text-center">
        Ainda não tem uma conta?{' '}
        <Link to={ROUTES.signUp} className={TEXT_LINK_CLASSES}>
          Cadastre-se
        </Link>
      </p>
    </form>
  );
};
