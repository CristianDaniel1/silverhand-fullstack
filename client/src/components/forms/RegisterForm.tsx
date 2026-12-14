import { Link } from 'react-router';
import { Button } from '../ui/Button.tsx';
import { Input } from '../ui/Input.tsx';
import { PasswordInput } from '../ui/PasswordInput.tsx';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import type { RegisterType } from '../../schemas/register.ts';
import { RegisterSchema } from '../../schemas/register.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRegister } from '../../hooks/mutations/useRegister.ts';
import { InvalidInput } from '../ui/InvalidInput.tsx';
import { Spinner } from '../ui/Spinner.tsx';
import { registerDefault } from '../../utils/defaultValues.ts';

export const RegisterForm = () => {
  const { mutate, isPending } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterType>({
    resolver: zodResolver(RegisterSchema),
    ...registerDefault,
  });

  const onSubmit: SubmitHandler<RegisterType> = (data) => {
    const { confirmPassword, ...user } = data;
    if (confirmPassword !== user.password) return;
    mutate({ user });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="z-[2] mx-auto animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md bg-white px-6 py-12 md:w-[47rem] md:px-12"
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
            isInValid={errors.name ? true : false}
            {...register('name')}
            placeholder="Digite o seu nome"
          />
          {errors.name && <InvalidInput text={errors.name.message!} />}
        </div>
        <div>
          <Input
            id="email"
            label="E-mail *"
            isInValid={errors.email ? true : false}
            autoComplete="email"
            type="email"
            {...register('email')}
            placeholder="Digite o seu e-mail"
          />
          {errors.email && <InvalidInput text={errors.email.message!} />}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
        <div>
          <Input
            id="cpf"
            label="CPF *"
            type="number"
            isInValid={errors.cpf ? true : false}
            {...register('cpf')}
            placeholder="Digite o seu CPF"
          />
          {errors.cpf && <InvalidInput text={errors.cpf.message!} />}
        </div>
        <div>
          <Input
            id="telefone"
            label="Telefone/Celular"
            isInValid={errors.phoneNumber ? true : false}
            type="number"
            {...register('phoneNumber')}
            placeholder="Digite o seu Telefone ou celular"
          />
          {errors.phoneNumber && <InvalidInput text={errors.phoneNumber.message!} />}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
        <div>
          <Input
            id="endereco"
            label="Endereço *"
            isInValid={errors.address ? true : false}
            placeholder="Digite o seu endereço"
            type="text"
            {...register('address')}
          />
          {errors.address && <InvalidInput text={errors.address.message!} />}
        </div>
        <div>
          <Input
            id="cep"
            label="CEP para entrega *"
            isInValid={errors.zipCode ? true : false}
            type="number"
            {...register('zipCode')}
            placeholder="Informe o CEP"
          />
          {errors.zipCode && <InvalidInput text={errors.zipCode.message!} />}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
        <div>
          <PasswordInput
            id="password"
            label="Senha *"
            autoComplete="new-password"
            isInValid={errors.password ? true : false}
            {...register('password')}
            placeholder="Digite uma senha segura"
          />
          {errors.password && <InvalidInput text={errors.password.message!} />}
        </div>
        <div>
          <PasswordInput
            id="confirm-password"
            label="Confirmar senha *"
            isInValid={errors.confirmPassword ? true : false}
            autoComplete="new-password"
            {...register('confirmPassword')}
            placeholder="Confirme a sua nova senha"
          />
          {errors.confirmPassword && <InvalidInput text={errors.confirmPassword.message!} />}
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
      <p className="mt-6 text-balance text-center">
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
