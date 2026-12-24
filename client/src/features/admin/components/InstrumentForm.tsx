import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type FieldPath } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { Button } from '@/shared/components/ui/Button';
import { Checkbox } from '@/shared/components/ui/Checkbox';
import { Input } from '@/shared/components/ui/Input';
import { Select } from '@/shared/components/ui/Select';
import { Textarea } from '@/shared/components/ui/Textarea';
import { adminInstrumentRoute } from '@/shared/constants/routes.constants';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { isApiError } from '@/shared/lib/api-error';
import { CATEGORY_OPTIONS } from '../data/instrument-options.data';
import { useCreateInstrument } from '../hooks/mutations/useCreateInstrument';
import { useUpdateInstrument } from '../hooks/mutations/useUpdateInstrument';
import {
  InstrumentFormSchema,
  type InstrumentFormInput,
  type InstrumentFormValues,
} from '../schemas/instrument-form.schema';
import { toInstrumentBody, toInstrumentFormInput } from '../utils/instrument-form.utils';
import { SpecsFieldset } from './SpecsFieldset';

interface InstrumentFormProps {
  /** The instrument being edited; absent when creating one. */
  instrument?: Instrument;
}

const FORM_FIELDS = new Set<string>(Object.keys(InstrumentFormSchema.shape));

const isFormField = (field: string): field is FieldPath<InstrumentFormInput> =>
  FORM_FIELDS.has(field);

/** Creates or edits an instrument. After creating, it opens the edit page to add photos. */
export const InstrumentForm = ({ instrument }: InstrumentFormProps) => {
  // reset() only works if register() runs on every render, which the React Compiler would skip.
  'use no memo';

  const navigate = useNavigate();
  const createInstrument = useCreateInstrument();
  const updateInstrument = useUpdateInstrument();
  const isPending = createInstrument.isPending || updateInstrument.isPending;
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm<InstrumentFormInput, unknown, InstrumentFormValues>({
    resolver: zodResolver(InstrumentFormSchema),
    defaultValues: toInstrumentFormInput(instrument),
  });

  /** The API's answer goes next to the field it is about; anything else, above the buttons. */
  const showApiError = (error: Error) => {
    if (isApiError(error) && error.code === 'INSTRUMENT_EXISTS') {
      setError('name', { message: error.message });
      return;
    }

    const fieldErrors = isApiError(error) ? error.details : [];
    const knownFieldErrors = fieldErrors.filter((fieldError) => isFormField(fieldError.field));
    knownFieldErrors.forEach((fieldError) => {
      if (isFormField(fieldError.field))
        setError(fieldError.field, { message: fieldError.message });
    });
    if (!knownFieldErrors.length) {
      setError('root', { message: error.message || 'Não foi possível salvar o instrumento' });
    }
  };

  const saveInstrument = (values: InstrumentFormValues) => {
    const body = toInstrumentBody(values);

    if (instrument) {
      updateInstrument.mutate(
        { id: instrument.id, instrument: body },
        { onSuccess: (saved) => reset(toInstrumentFormInput(saved)), onError: showApiError },
      );
      return;
    }

    createInstrument.mutate(body, {
      onSuccess: (created) => navigate(adminInstrumentRoute(created.id), { replace: true }),
      onError: showApiError,
    });
  };

  return (
    <form onSubmit={handleSubmit(saveInstrument)} noValidate className="grid gap-5 sm:grid-cols-2">
      <Input
        id="instrument-name"
        label="Nome"
        fieldClassName="sm:col-span-2"
        hint="Como aparece na loja. O endereço da página é gerado a partir dele."
        error={errors.name?.message}
        {...register('name')}
      />
      <Input
        id="instrument-brand"
        label="Marca"
        error={errors.brand?.message}
        {...register('brand')}
      />
      <Select
        id="instrument-category"
        label="Categoria"
        placeholder="Escolha a categoria"
        options={CATEGORY_OPTIONS}
        error={errors.category?.message}
        {...register('category')}
      />
      <Input
        id="instrument-price"
        label="Preço (R$)"
        type="number"
        inputMode="decimal"
        min={0}
        step={0.01}
        error={errors.price?.message}
        {...register('price', { valueAsNumber: true })}
      />
      <Input
        id="instrument-stock"
        label="Estoque"
        type="number"
        inputMode="numeric"
        min={0}
        step={1}
        error={errors.stock?.message}
        {...register('stock', { valueAsNumber: true })}
      />
      <Input
        id="instrument-strings"
        label="Cordas"
        type="number"
        inputMode="numeric"
        min={1}
        max={12}
        step={1}
        error={errors.stringNum?.message}
        {...register('stringNum', { valueAsNumber: true })}
      />
      <Checkbox
        id="instrument-featured"
        label="Escolha do Johnny"
        hint="Aparece em destaque na página inicial."
        className="self-center"
        {...register('isFeatured')}
      />
      <Textarea
        id="instrument-description"
        label="Descrição (opcional)"
        fieldClassName="sm:col-span-2"
        rows={5}
        error={errors.description?.message}
        {...register('description')}
      />
      <Textarea
        id="instrument-legend"
        label="Lenda do instrumento (opcional)"
        hint="Uma fala curta na voz do Johnny, mostrada na página do produto."
        fieldClassName="sm:col-span-2"
        rows={2}
        error={errors.legend?.message}
        {...register('legend')}
      />
      <SpecsFieldset control={control} register={register} errors={errors.specs} />
      {errors.root && (
        <p role="alert" className="font-medium text-danger sm:col-span-2">
          {errors.root.message}
        </p>
      )}
      <div className="flex justify-end gap-3 sm:col-span-2">
        {instrument && (
          <Button variant="ghost" disabled={!isDirty || isPending} onClick={() => reset()}>
            Desfazer
          </Button>
        )}
        <Button type="submit" disabled={Boolean(instrument) && !isDirty} isLoading={isPending}>
          {instrument ? 'Salvar alterações' : 'Cadastrar instrumento'}
        </Button>
      </div>
    </form>
  );
};
