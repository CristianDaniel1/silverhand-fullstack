import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import type { User } from '@/shared/interfaces/user.interface';
import { maskCpf, maskOnChange, maskPhone } from '@/shared/utils/mask.utils';
import { useUpdateUser } from '../hooks/mutations/useUpdateUser';
import { PersonalDataSchema, type PersonalDataFormValues } from '../schemas/profile.schema';

interface PersonalDataFormProps {
  user: User;
}

export const PersonalDataForm = ({ user }: PersonalDataFormProps) => {
  // reset() only works if register() runs on every render, which the React Compiler would skip.
  'use no memo';

  const { mutate: updateUser, isPending } = useUpdateUser();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<PersonalDataFormValues>({
    resolver: zodResolver(PersonalDataSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      cpf: maskCpf(user.cpf),
      phoneNumber: maskPhone(user.phoneNumber ?? ''),
    },
  });

  const savePersonalData = (personalData: PersonalDataFormValues) =>
    updateUser({ id: user.id, user: personalData }, { onSuccess: () => reset(personalData) });

  return (
    <form
      onSubmit={handleSubmit(savePersonalData)}
      noValidate
      className="grid gap-5 sm:grid-cols-2"
    >
      <Input
        id="profile-name"
        label="Nome completo"
        autoComplete="name"
        fieldClassName="sm:col-span-2"
        error={errors.name?.message}
        {...register('name')}
      />
      <Input
        id="profile-email"
        label="E-mail"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        id="profile-phone"
        label="Telefone (opcional)"
        type="tel"
        autoComplete="tel-national"
        error={errors.phoneNumber?.message}
        {...register('phoneNumber', { onChange: maskOnChange(maskPhone) })}
      />
      <Input
        id="profile-cpf"
        label="CPF"
        inputMode="numeric"
        error={errors.cpf?.message}
        {...register('cpf', { onChange: maskOnChange(maskCpf) })}
      />
      <div className="flex items-end justify-end gap-3 sm:col-span-2">
        <Button variant="ghost" disabled={!isDirty || isPending} onClick={() => reset()}>
          Desfazer
        </Button>
        <Button type="submit" disabled={!isDirty} isLoading={isPending}>
          Salvar dados
        </Button>
      </div>
    </form>
  );
};
