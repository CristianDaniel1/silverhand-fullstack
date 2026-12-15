import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Link } from 'react-router';
import { Button } from '@/shared/components/legacy-ui/Button';
import { Input } from '@/shared/components/legacy-ui/Input';
import { InvalidInput } from '@/shared/components/legacy-ui/InvalidInput';
import { PasswordInput } from '@/shared/components/legacy-ui/PasswordInput';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';
import { useRegister } from '../hooks/mutations/useRegister';
import { REGISTER_DEFAULT_VALUES } from '../data/register-defaults.data';
import { RegisterSchema, type RegisterFormValues } from '../schemas/register.schema';

export const RegisterForm = () => {
  const { mutate, isPending } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: REGISTER_DEFAULT_VALUES,
  });

  const onSubmit: SubmitHandler<RegisterFormValues> = (data) => {
    const { confirmPassword, ...user } = data;
    if (confirmPassword !== user.password) return;
    mutate(user);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="z-2 mx-auto animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md bg-white px-6 py-12 md:w-188 md:px-12"
    >
      <h2 className="pb-6 text-center font-merry text-4xl">Cadastro</h2>
      <p className="pb-10 text-center">
        Preencha os campos abaixo e aproveite variedade e estilo de{' '}
        <span className="font-medium text-primary">SilverHand</span>
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
        <div>
          <Input
            id="name"
            label="Nome *"
            type="text"
            isInValid={Boolean(errors.name)}
            {...register('name')}
            placeholder="Digite o seu nome"
          />
          {errors.name?.message && <InvalidInput text={errors.name.message} />}
        </div>
        <div>
          <Input
            id="email"
            label="E-mail *"
            isInValid={Boolean(errors.email)}
            autoComplete="email"
            type="email"
            {...register('email')}
            placeholder="Digite o seu e-mail"
          />
          {errors.email?.message && <InvalidInput text={errors.email.message} />}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
        <div>
          <Input
            id="cpf"
            label="CPF *"
            type="number"
            isInValid={Boolean(errors.cpf)}
            {...register('cpf')}
            placeholder="Digite o seu CPF"
          />
          {errors.cpf?.message && <InvalidInput text={errors.cpf.message} />}
        </div>
        <div>
          <Input
            id="telefone"
            label="Telefone/Celular"
            isInValid={Boolean(errors.phoneNumber)}
            type="number"
            {...register('phoneNumber')}
            placeholder="Digite o seu Telefone ou celular"
          />
          {errors.phoneNumber?.message && <InvalidInput text={errors.phoneNumber.message} />}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
        <div>
          <Input
            id="endereco"
            label="Endereço *"
            isInValid={Boolean(errors.address)}
            placeholder="Digite o seu endereço"
            type="text"
            {...register('address')}
          />
          {errors.address?.message && <InvalidInput text={errors.address.message} />}
        </div>
        <div>
          <Input
            id="cep"
            label="CEP para entrega *"
            isInValid={Boolean(errors.zipCode)}
            type="number"
            {...register('zipCode')}
            placeholder="Informe o CEP"
          />
          {errors.zipCode?.message && <InvalidInput text={errors.zipCode.message} />}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
        <div>
          <PasswordInput
            id="password"
            label="Senha *"
            autoComplete="new-password"
            isInValid={Boolean(errors.password)}
            {...register('password')}
            placeholder="Digite uma senha segura"
          />
          {errors.password?.message && <InvalidInput text={errors.password.message} />}
        </div>
        <div>
          <PasswordInput
            id="confirm-password"
            label="Confirmar senha *"
            isInValid={Boolean(errors.confirmPassword)}
            autoComplete="new-password"
            {...register('confirmPassword')}
            placeholder="Confirme a sua nova senha"
          />
          {errors.confirmPassword?.message && (
            <InvalidInput text={errors.confirmPassword.message} />
          )}
        </div>
      </div>
      <Button
        disabled={isPending}
        className="my-6 flex w-full items-center justify-center gap-2 text-lg"
        bgColor
      >
        {isPending ? (
          <>
            <Spinner /> Carregando...
          </>
        ) : (
          'Cadastrar-se'
        )}
      </Button>
      <p className="mt-6 text-center text-balance">
        Já tem uma conta em SilverHand?{' '}
        <Link
          to="/login"
          className="font-semibold text-primary duration-200 active:text-secundary sm:hover:text-secundary"
        >
          Faça seu login
        </Link>
      </p>
    </form>
  );
};
