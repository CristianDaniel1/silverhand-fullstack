import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { ADDRESS_LOOKUP_HINTS } from '@/shared/data/address-lookup-hints.data';
import { useAddressLookup } from '@/shared/hooks/useAddressLookup';
import { maskOnChange, maskZipCode, onlyDigits } from '@/shared/utils/mask.utils';
import type { OrderShipping } from '../../interfaces/order.interface';
import { ShippingSchema, type ShippingFormValues } from '../../schemas/shipping.schema';

interface ShippingStepProps {
  defaultShipping: OrderShipping;
  /** Receives the CEP as it is typed, to update the shipping quote. */
  onZipCodeChange: (zipCode: string) => void;
  onContinue: (shipping: OrderShipping) => void;
}

/** First step: who receives and where. Starts from the profile and can be changed. */
export const ShippingStep = ({
  defaultShipping,
  onZipCodeChange,
  onContinue,
}: ShippingStepProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ShippingFormValues>({
    resolver: zodResolver(ShippingSchema),
    defaultValues: { ...defaultShipping, zipCode: maskZipCode(defaultShipping.zipCode) },
  });
  const {
    status: lookupStatus,
    lookUp,
    cancelLookUp,
  } = useAddressLookup((address) => setValue('address', address, { shouldValidate: true }));

  const zipCodeField = register('zipCode', {
    onChange: (event: { target: HTMLInputElement }) => {
      maskOnChange(maskZipCode)(event);
      onZipCodeChange(event.target.value);
      void lookUp(event.target.value);
    },
  });

  const submitShipping = (shipping: ShippingFormValues) =>
    onContinue({ ...shipping, zipCode: onlyDigits(shipping.zipCode) });

  return (
    <form onSubmit={handleSubmit(submitShipping)} noValidate className="flex flex-col gap-5">
      <h2 className="font-display text-2xl text-ink">Para onde vai?</h2>
      <Input
        id="recipientName"
        label="Nome de quem recebe"
        autoComplete="name"
        error={errors.recipientName?.message}
        {...register('recipientName')}
      />
      <Input
        id="zipCode"
        label="CEP"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="00000-000"
        className="max-w-48"
        error={errors.zipCode?.message}
        {...zipCodeField}
      />
      <Input
        id="address"
        label="Endereço completo"
        autoComplete="street-address"
        hint={ADDRESS_LOOKUP_HINTS[lookupStatus]}
        error={errors.address?.message}
        {...register('address', { onChange: cancelLookUp })}
      />
      <Button type="submit" className="self-end">
        Continuar para o pagamento
      </Button>
    </form>
  );
};
