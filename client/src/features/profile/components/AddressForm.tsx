import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { ADDRESS_LOOKUP_HINTS } from '@/shared/data/address-lookup-hints.data';
import { useAddressLookup } from '@/shared/hooks/useAddressLookup';
import type { User } from '@/shared/interfaces/user.interface';
import { maskOnChange, maskZipCode } from '@/shared/utils/mask.utils';
import { useUpdateUser } from '../hooks/mutations/useUpdateUser';
import { AddressSchema, type AddressFormValues } from '../schemas/profile.schema';

interface AddressFormProps {
  user: User;
}

/** Default delivery address; the CEP fills the street through ViaCEP. */
export const AddressForm = ({ user }: AddressFormProps) => {
  // reset() only works if register() runs on every render, which the React Compiler would skip.
  'use no memo';

  const { mutate: updateUser, isPending } = useUpdateUser();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(AddressSchema),
    defaultValues: { zipCode: maskZipCode(user.zipCode), address: user.address },
  });
  const {
    status: lookupStatus,
    lookUp,
    cancelLookUp,
  } = useAddressLookup((address) =>
    setValue('address', address, { shouldDirty: true, shouldValidate: true }),
  );

  const saveAddress = (address: AddressFormValues) =>
    updateUser({ id: user.id, user: address }, { onSuccess: () => reset(address) });

  return (
    <form onSubmit={handleSubmit(saveAddress)} noValidate className="flex flex-col gap-5">
      <Input
        id="profile-zip-code"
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
        id="profile-address"
        label="Endereço completo"
        autoComplete="street-address"
        hint={ADDRESS_LOOKUP_HINTS[lookupStatus]}
        error={errors.address?.message}
        {...register('address', { onChange: cancelLookUp })}
      />
      <div className="flex justify-end gap-3">
        <Button variant="ghost" disabled={!isDirty || isPending} onClick={() => reset()}>
          Desfazer
        </Button>
        <Button type="submit" disabled={!isDirty} isLoading={isPending}>
          Salvar endereço
        </Button>
      </div>
    </form>
  );
};
