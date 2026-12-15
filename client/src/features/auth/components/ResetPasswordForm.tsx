import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Button } from '@/shared/components/legacy-ui/Button';
import { InvalidInput } from '@/shared/components/legacy-ui/InvalidInput';
import { PasswordInput } from '@/shared/components/legacy-ui/PasswordInput';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';
import { useResetPassword } from '../hooks/mutations/useResetPassword';
import { NewPasswordSchema, type NewPasswordFormValues } from '../schemas/login.schema';

interface ResetPasswordFormProps {
  /** Token from the link sent by e-mail. */
  token: string;
}

export const ResetPasswordForm = ({ token }: ResetPasswordFormProps) => {
  const { mutate, isPending } = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewPasswordFormValues>({
    resolver: zodResolver(NewPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onSubmit: SubmitHandler<NewPasswordFormValues> = (data) => {
    mutate({ token, newPassword: data.password });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto block animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md bg-white px-8 py-8 md:px-14 lg:py-16 xl:w-160"
    >
      <h2 className="pb-6 text-center font-merry text-4xl">Informe a sua nova senha</h2>
      <p className="pb-10 text-center">Digite uma senha segura, e não compartilhe com ninguém</p>

      <div className="relative">
        <PasswordInput
          id="password"
          label="Digite a sua nova senha"
          placeholder="Digite a sua senha"
          isInValid={Boolean(errors.password)}
          autoComplete="new-password"
          {...register('password')}
        />
        {errors.password?.message && <InvalidInput text={errors.password.message} />}
      </div>
      <div>
        <PasswordInput
          id="confirm-password"
          label="Confirmar senha"
          autoComplete="new-password"
          {...register('confirmPassword')}
          isInValid={Boolean(errors.confirmPassword)}
          placeholder="Confirme a sua nova senha"
        />
        {errors.confirmPassword?.message && <InvalidInput text={errors.confirmPassword.message} />}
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
  );
};
