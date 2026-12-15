import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { PencilIcon } from '@/shared/components/icons/PencilIcon';
import { Button } from '@/shared/components/legacy-ui/Button';
import { Input } from '@/shared/components/legacy-ui/Input';
import { InvalidInput } from '@/shared/components/legacy-ui/InvalidInput';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';
import type { User } from '@/shared/interfaces/user.interface';
import { cn } from '@/shared/lib/cn';
import { formatDateLong } from '@/shared/utils/format.utils';
import { useUpdateUser } from '../hooks/mutations/useUpdateUser';
import { UpdateUserSchema, type UpdateUserFormValues } from '../schemas/update-user.schema';

interface ProfileInfoProps {
  userInfo: User;
}

export const ProfileInfo = ({ userInfo }: ProfileInfoProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const { mutate, isPending } = useUpdateUser();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateUserFormValues>({
    resolver: zodResolver(UpdateUserSchema),
    defaultValues: {
      name: userInfo.name,
      email: userInfo.email,
      cpf: userInfo.cpf,
      phoneNumber: userInfo.phoneNumber ?? '',
      address: userInfo.address,
      zipCode: userInfo.zipCode,
    },
  });

  const handleToggleEditing = () => {
    if (isEditing) reset();
    setIsEditing((wasEditing) => !wasEditing);
  };

  const onSubmit: SubmitHandler<UpdateUserFormValues> = (data) => {
    mutate({ user: data, id: userInfo.id });

    setIsEditing(false);
  };

  return (
    <>
      <div className="flex justify-between">
        <h2 className="pb-6 font-merry text-xl">Seus dados</h2>
        <button
          onClick={handleToggleEditing}
          className={cn(
            'flex items-center justify-center gap-2 border border-secundary/60 px-5 py-2 font-medium text-secundary/60 hover:border-black hover:text-black',
            isEditing && 'border border-black text-black',
          )}
        >
          <PencilIcon /> {isEditing ? 'Editando...' : 'Editar'}
        </button>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
          <div>
            <Input
              id="name"
              label={`Nome ${isEditing ? '*' : ''}`}
              type="text"
              isInValid={Boolean(errors.name)}
              {...register('name')}
              disabled={!isEditing}
              placeholder="Digite o seu nome"
            />
            {errors.name?.message && <InvalidInput text={errors.name.message} />}
          </div>
          <div>
            <Input
              id="email"
              label={`E-mail ${isEditing ? '*' : ''}`}
              autoComplete="email"
              type="email"
              disabled={!isEditing}
              isInValid={Boolean(errors.email)}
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
              label={`CPF ${isEditing ? '*' : ''}`}
              disabled={!isEditing}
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
              type="number"
              disabled={!isEditing}
              isInValid={Boolean(errors.phoneNumber)}
              {...register('phoneNumber')}
              placeholder="Digite o seu Telefone ou celular"
            />
            {errors.phoneNumber?.message && <InvalidInput text={errors.phoneNumber.message} />}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
          <div>
            <Input
              id="address"
              label={`Endereço ${isEditing ? '*' : ''}`}
              disabled={!isEditing}
              type="text"
              isInValid={Boolean(errors.address)}
              {...register('address')}
              placeholder="Informe o Endereço"
            />
            {errors.address?.message && <InvalidInput text={errors.address.message} />}
          </div>
          <div>
            <Input
              id="cep"
              label={`CEP ${isEditing ? '*' : ''}`}
              disabled={!isEditing}
              type="number"
              isInValid={Boolean(errors.zipCode)}
              {...register('zipCode')}
              placeholder="Informe o CEP"
            />
            {errors.zipCode?.message && <InvalidInput text={errors.zipCode.message} />}
          </div>
        </div>
        {isEditing && (
          <div className="flex gap-4 pt-10 md:justify-end">
            <button
              type="button"
              disabled={isPending}
              onClick={handleToggleEditing}
              className="border border-secundary/40 px-6 py-3 font-medium tracking-wide text-secundary/70 duration-200 hover:border-secundary hover:text-secundary active:border-secundary"
            >
              Cancelar
            </button>
            <Button disabled={isPending} className="flex items-center gap-2" bgColor>
              {isPending ? (
                <>
                  <Spinner className="size-6" /> Salvando...
                </>
              ) : (
                'Confirmar'
              )}
            </Button>
          </div>
        )}
      </form>
      <p className="pt-4 text-sm font-medium text-secundary/80">
        Última atualização: {formatDateLong(userInfo.updatedAt)}
      </p>
    </>
  );
};
