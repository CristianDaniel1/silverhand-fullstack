import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Link } from 'react-router';
import { Button } from '@/shared/components/legacy-ui/Button';
import { Input } from '@/shared/components/legacy-ui/Input';
import { InvalidInput } from '@/shared/components/legacy-ui/InvalidInput';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';
import { useRequestPasswordReset } from '../hooks/mutations/useRequestPasswordReset';
import { EmailSchema, type EmailFormValues } from '../schemas/login.schema';

export const ForgotPasswordForm = () => {
  const { mutate, isPending, isSuccess } = useRequestPasswordReset();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailFormValues>({
    resolver: zodResolver(EmailSchema),
    defaultValues: { email: '' },
  });

  const onSubmit: SubmitHandler<EmailFormValues> = (data) => {
    mutate(data.email);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto block animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md bg-white px-8 py-8 md:px-14 lg:py-16 xl:w-160"
    >
      <h2 className="pb-6 text-center font-merry text-4xl">
        {isSuccess ? 'E-mail enviado!' : 'Esqueceu a senha?'}
      </h2>
      <p className="pb-10 text-center">
        {isSuccess
          ? 'Verifique o seu e-mail, enviamos um link para redefinir a sua senha'
          : 'Informe o seu e-mail para enviarmos e-mail de redefinição de senha'}
      </p>
      {!isSuccess && (
        <>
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
          <Button
            className="my-6 flex w-full items-center justify-center gap-3 text-lg"
            bgColor
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Spinner className="size-6" /> <span>Carregando...</span>
              </>
            ) : (
              'Confirmar'
            )}
          </Button>
        </>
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
    </form>
  );
};
