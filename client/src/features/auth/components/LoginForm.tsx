import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Link } from 'react-router';
import { Button } from '@/shared/components/legacy-ui/Button';
import { Input } from '@/shared/components/legacy-ui/Input';
import { InvalidInput } from '@/shared/components/legacy-ui/InvalidInput';
import { PasswordInput } from '@/shared/components/legacy-ui/PasswordInput';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';
import { useLogin } from '../hooks/mutations/useLogin';
import { LoginSchema, type LoginFormValues } from '../schemas/login.schema';

export const LoginForm = () => {
  const { mutate, isPending, isError, error } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = (data) => {
    mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto h-full animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md px-8 py-8 md:px-14 lg:py-16 xl:w-160"
    >
      <h2 className="pb-6 text-center font-merry text-4xl">Bem-vindo(a) de volta!</h2>
      <p className="pb-10 text-center">
        Entre na sua conta e aproveite todos os instrumentos no puro estilo rock!
      </p>
      <div>
        <Input
          id="email"
          label="Seu e-mail"
          type="email"
          {...register('email')}
          autoComplete="email"
          isInValid={Boolean(errors.email)}
          placeholder="Digite o seu e-mail"
        />
        {errors.email?.message && <InvalidInput text={errors.email.message} />}
      </div>
      <div className="relative">
        <PasswordInput
          id="password"
          label="Sua senha"
          placeholder="Digite a sua senha"
          isInValid={Boolean(errors.password)}
          autoComplete="current-password"
          {...register('password')}
        />
        {errors.password?.message && <InvalidInput text={errors.password.message} />}
      </div>
      <Button className="my-6 flex w-full items-center justify-center gap-3 text-lg" bgColor>
        {isPending && <Spinner className="size-6" />}
        {isPending ? 'Carregando...' : 'Entrar'}
      </Button>
      {isError && (
        <div className="text-center">
          <InvalidInput text={error?.message ?? 'Dados incorretos'} />
        </div>
      )}
      <p className="mt-6 text-center">
        Ainda não tem uma conta?{' '}
        <Link
          to="/cadastro"
          className="font-semibold text-primary duration-200 active:text-secundary sm:hover:text-secundary"
        >
          Cadastre-se
        </Link>
      </p>
      <p className="mt-6 text-center">
        <Link
          to="/esqueci-minha-senha"
          className="font-semibold text-primary duration-200 active:text-secundary sm:hover:text-secundary"
        >
          Esqueci minha senha
        </Link>
      </p>
    </form>
  );
};
