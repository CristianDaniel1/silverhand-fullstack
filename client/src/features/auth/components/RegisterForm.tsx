import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { PasswordInput } from '@/shared/components/ui/PasswordInput';
import { TEXT_LINK_CLASSES } from '@/shared/components/ui/styles/link.styles';
import { ROUTES } from '@/shared/constants/routes.constants';
import { ADDRESS_LOOKUP_HINTS } from '@/shared/data/address-lookup-hints.data';
import { useAddressLookup } from '@/shared/hooks/useAddressLookup';
import { maskCpf, maskOnChange, maskPhone, maskZipCode } from '@/shared/utils/mask.utils';
import { useRegister } from '../hooks/mutations/useRegister';
import { REGISTER_DEFAULT_VALUES } from '../data/register-defaults.data';
import { RegisterSchema, type RegisterFormValues } from '../schemas/register.schema';
import { AuthFormHeader } from './AuthFormHeader';
import { FormAlert } from './FormAlert';

export const RegisterForm = () => {
  const { mutate: registerUser, isPending, error } = useRegister();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: REGISTER_DEFAULT_VALUES,
  });
  const {
    status: lookupStatus,
    lookUp,
    cancelLookUp,
  } = useAddressLookup((address) => setValue('address', address, { shouldValidate: true }));

  const submitAccount = ({ confirmPassword: _confirmPassword, ...account }: RegisterFormValues) =>
    registerUser(account);

  return (
    <form onSubmit={handleSubmit(submitAccount)} noValidate className="flex flex-col gap-5">
      <AuthFormHeader title="Cadastro" align="center">
        Preencha os campos abaixo e aproveite variedade e estilo de{' '}
        <span className="font-semibold text-ember-deep">SilverHand</span>
      </AuthFormHeader>
      <FormAlert message={error?.message} />
      <Input
        id="name"
        label="Nome completo"
        autoComplete="name"
        error={errors.name?.message}
        {...register('name')}
      />
      <Input
        id="email"
        label="E-mail"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          id="cpf"
          label="CPF"
          inputMode="numeric"
          error={errors.cpf?.message}
          {...register('cpf', { onChange: maskOnChange(maskCpf) })}
        />
        <Input
          id="phoneNumber"
          label="Telefone (opcional)"
          type="tel"
          autoComplete="tel-national"
          error={errors.phoneNumber?.message}
          {...register('phoneNumber', { onChange: maskOnChange(maskPhone) })}
        />
      </div>
      <Input
        id="zipCode"
        label="CEP"
        inputMode="numeric"
        autoComplete="postal-code"
        className="max-w-48"
        error={errors.zipCode?.message}
        {...register('zipCode', {
          onChange: (event: { target: HTMLInputElement }) => {
            maskOnChange(maskZipCode)(event);
            void lookUp(event.target.value);
          },
        })}
      />
      <Input
        id="address"
        label="Endereço completo"
        autoComplete="street-address"
        hint={ADDRESS_LOOKUP_HINTS[lookupStatus]}
        error={errors.address?.message}
        {...register('address', { onChange: cancelLookUp })}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <PasswordInput
          id="password"
          label="Senha"
          autoComplete="new-password"
          hint="Pelo menos 6 caracteres."
          error={errors.password?.message}
          {...register('password')}
        />
        <PasswordInput
          id="confirmPassword"
          label="Confirme a senha"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
      </div>
      <Button type="submit" size="lg" isLoading={isPending}>
        Criar conta
      </Button>
      <p className="text-center">
        Já tem uma conta em SilverHand?{' '}
        <Link to={ROUTES.login} className={TEXT_LINK_CLASSES}>
          Faça seu login
        </Link>
      </p>
    </form>
  );
};
