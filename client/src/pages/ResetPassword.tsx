import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { Button } from '../components/ui/Button';
import { zodResolver } from '@hookform/resolvers/zod';
import { PasswordInput } from '../components/ui/PasswordInput';
import { InvalidInput } from '../components/ui/InvalidInput';
import type { PasswordType } from '../schemas/login';
import { PasswordSchema } from '../schemas/login';
import { useResetPassword } from '../hooks/mutations/useResetPassword';
import { Spinner } from '../components/ui/Spinner';

const ResetPassword = () => {
  const { mutate, isPending } = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordType>({
    resolver: zodResolver(PasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit: SubmitHandler<PasswordType> = (data) => {
    if (data.confirmPassword !== data.password) return;

    mutate({ newPassword: data.password });
  };

  return (
    <main className="bg-slate-50 pt-8 sm:pt-12">
      <div className="padding-y max-container-3 lg:max-container-2 padding-x flex min-h-screen justify-center gap-14 bg-white">
        <div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto block animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md bg-white px-8 py-8 md:px-14 lg:py-16 xl:w-[40rem]"
          >
            <h2 className="pb-6 text-center font-merry text-4xl">Informe a sua nova senha</h2>
            <p className="pb-10 text-center">
              Digite uma senha segura, e não compartilhe com ninguém
            </p>

            <div className="relative">
              <PasswordInput
                id="password"
                label="Digite a sua nova senha"
                placeholder="Digite a sua senha"
                isInValid={errors.password ? true : false}
                autoComplete="current-password"
                {...register('password')}
              />
              {errors.password && <InvalidInput text={errors.password.message!} />}
            </div>
            <div>
              <PasswordInput
                id="confirm-password"
                label="Confirmar senha"
                autoComplete="new-password"
                {...register('confirmPassword')}
                isInValid={errors.password ? true : false}
                placeholder="Confirme a sua nova senha"
              />
              {errors.confirmPassword && <InvalidInput text={errors.confirmPassword.message!} />}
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
          </form>
        </div>
      </div>
    </main>
  );
};

export default ResetPassword;
