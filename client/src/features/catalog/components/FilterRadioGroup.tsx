import type { FilterOption } from '../interfaces/filter-option.interface';

interface FilterRadioGroupProps<Value extends string | number> {
  legend: string;
  name: string;
  options: FilterOption<Value>[];
  /** Undefined selects "Todas". */
  value?: Value;
  onChange: (value?: Value) => void;
}

/** Group of radio buttons with an "all" option first. */
export const FilterRadioGroup = <Value extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
}: FilterRadioGroupProps<Value>) => {
  const allOptions = [{ value: undefined, label: 'Todas' }, ...options];

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-semibold tracking-wider text-ink uppercase">
        {legend}
      </legend>
      {allOptions.map((option) => (
        <label
          key={option.label}
          className="flex cursor-pointer items-center gap-3 rounded-control py-1 text-ink hover:text-ember-deep"
        >
          <input
            type="radio"
            name={name}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            className="size-4 accent-ember-deep"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
};
