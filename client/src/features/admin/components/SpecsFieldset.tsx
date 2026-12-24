import {
  useFieldArray,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from 'react-hook-form';
import { PlusIcon } from '@/shared/components/icons/PlusIcon';
import { TrashIcon } from '@/shared/components/icons/TrashIcon';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { EMPTY_SPEC } from '../data/empty-spec.data';
import type { InstrumentFormInput, InstrumentFormValues } from '../schemas/instrument-form.schema';

interface SpecsFieldsetProps {
  control: Control<InstrumentFormInput, unknown, InstrumentFormValues>;
  register: UseFormRegister<InstrumentFormInput>;
  errors: FieldErrors<InstrumentFormInput>['specs'];
}

/** Editable list of "name: value" technical details (Corpo: Mogno, Escala: 25,5"). */
export const SpecsFieldset = ({ control, register, errors }: SpecsFieldsetProps) => {
  const { fields, append, remove } = useFieldArray({ control, name: 'specs' });

  return (
    <fieldset className="flex flex-col gap-4 border border-line p-4 sm:col-span-2">
      <legend className="px-1 font-semibold text-ink">Especificações</legend>
      <p className="-mt-2 text-sm text-smoke">
        Aparecem numa tabela na página do produto. Linhas vazias são ignoradas.
      </p>
      {fields.map((field, index) => (
        <div key={field.id} className="grid items-start gap-3 sm:grid-cols-[1fr_2fr_auto]">
          <Input
            id={`spec-label-${index}`}
            label={`Nome ${index + 1}`}
            placeholder="Corpo"
            error={errors?.[index]?.label?.message}
            {...register(`specs.${index}.label`)}
          />
          <Input
            id={`spec-value-${index}`}
            label={`Valor ${index + 1}`}
            placeholder="Mogno"
            error={errors?.[index]?.value?.message}
            {...register(`specs.${index}.value`)}
          />
          <Button
            variant="ghost"
            size="sm"
            className="sm:mt-7"
            onClick={() => remove(index)}
            aria-label={`Remover especificação ${index + 1}`}
          >
            <TrashIcon className="size-5" />
          </Button>
        </div>
      ))}
      <Button
        variant="secondary"
        size="sm"
        className="self-start"
        onClick={() => append(EMPTY_SPEC)}
      >
        <PlusIcon className="size-4" /> Adicionar especificação
      </Button>
    </fieldset>
  );
};
