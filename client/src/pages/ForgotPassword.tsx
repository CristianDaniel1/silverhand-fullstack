import johnnyImg from '../assets/johnny.webp';
import { Link } from 'react-router';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useRequestResetPwd } from '../hooks/mutations/useRequestResetPwd';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import type { EmailType } from '../schemas/login';
import { EmailSchema } from '../schemas/login';
import { zodResolver } from '@hookform/resolvers/zod';
import { InvalidInput } from '../components/ui/InvalidInput';
import { Spinner } from '../components/ui/Spinner';

const ForgotPassword = () => {
  const { mutate, isPending, isSuccess } = useRequestResetPwd();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailType>({
    resolver: zodResolver(EmailSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit: SubmitHandler<EmailType> = (data) => {
    mutate({ email: data.email });
  };

  return (
    <main className="relative min-h-screen">
      <div className="absolute bottom-0 left-0 right-0 top-0 hidden aspect-video h-full w-full overflow-clip rounded-lg lg:block">
        <img src={johnnyImg} alt="Johnny Silverhand" className="h-full w-full object-cover" />
        <div className="absolute bottom-0 left-0 w-full text-balance pb-10 pt-6 text-center text-2xl text-sky-400">
          <p>Da próxima, tenta anotar a senha, pode ser?</p>
        </div>
      </div>
      <div className="max-container absolute right-0 top-0 flex h-full w-full items-center justify-center">
        <div className="padding-x bg-transparent">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto block animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md bg-white px-8 py-8 md:px-14 lg:py-16 xl:w-[40rem]"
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
                    isInValid={errors.email ? true : false}
                    placeholder="Digite o seu e-mail"
                  />
                  {errors.email && <InvalidInput text={errors.email.message!} />}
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
        </div>
      </div>
    </main>
  );
};

export default ForgotPassword;
