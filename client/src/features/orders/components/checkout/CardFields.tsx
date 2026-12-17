import { Input } from '@/shared/components/ui/Input';
import { Select } from '@/shared/components/ui/Select';
import type { SelectOption } from '@/shared/components/ui/interfaces/select-option.interface';
import type {
  CardFieldErrors,
  CardFieldRegistrations,
} from '../../interfaces/card-fields.interface';
import { TEST_CARDS } from '../../data/test-cards.data';

interface CardFieldsProps {
  fields: CardFieldRegistrations;
  errors: CardFieldErrors;
  installmentOptions?: SelectOption[];
}

/** Test card fields. Nothing here is stored: the card goes only into the payment request. */
export const CardFields = ({ fields, errors, installmentOptions = [] }: CardFieldsProps) => (
  <div className="grid gap-4 sm:grid-cols-2">
    <p className="rounded-control border border-warning/40 bg-warning/5 px-4 py-3 text-sm text-ink sm:col-span-2">
      <strong>Ambiente de teste:</strong> nenhum valor é cobrado. Use {TEST_CARDS.approved} para
      aprovar ou {TEST_CARDS.declined} para ver uma recusa.
    </p>
    <Input
      id="cardNumber"
      label="Número do cartão"
      inputMode="numeric"
      autoComplete="cc-number"
      fieldClassName="sm:col-span-2"
      error={errors.number}
      {...fields.number}
    />
    <Input
      id="cardHolder"
      label="Nome impresso no cartão"
      autoComplete="cc-name"
      error={errors.holderName}
      {...fields.holderName}
    />
    <div className="grid grid-cols-2 gap-4">
      <Input
        id="cardExpiry"
        label="Validade"
        inputMode="numeric"
        autoComplete="cc-exp"
        placeholder="MM/AA"
        error={errors.expiry}
        {...fields.expiry}
      />
      <Input
        id="cardCvv"
        label="CVV"
        inputMode="numeric"
        autoComplete="cc-csc"
        maxLength={4}
        error={errors.cvv}
        {...fields.cvv}
      />
    </div>
    {fields.installments && (
      <Select
        id="installments"
        label="Parcelas"
        options={installmentOptions}
        fieldClassName="sm:col-span-2"
        error={errors.installments}
        {...fields.installments}
      />
    )}
  </div>
);
