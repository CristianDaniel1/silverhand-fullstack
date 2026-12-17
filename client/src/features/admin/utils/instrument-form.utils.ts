import type { Instrument } from '@/shared/interfaces/instrument.interface';
import type { InstrumentBody } from '../interfaces/instrument-body.interface';
import type { InstrumentFormInput, InstrumentFormValues } from '../schemas/instrument-form.schema';

/** One empty row, so a new instrument starts with a place to type the first spec. */
const EMPTY_SPEC = { label: '', value: '' };

/** Starting values of the form: the instrument being edited, or blanks for a new one. */
export const toInstrumentFormInput = (instrument?: Instrument): InstrumentFormInput => {
  if (!instrument) {
    return {
      name: '',
      brand: '',
      category: '',
      stringNum: 6,
      price: Number.NaN,
      stock: 0,
      isFeatured: false,
      description: '',
      legend: '',
      specs: [EMPTY_SPEC],
    };
  }

  const specs = Object.entries(instrument.specs ?? {}).map(([label, value]) => ({ label, value }));

  return {
    name: instrument.name,
    brand: instrument.brand,
    category: instrument.category,
    stringNum: instrument.stringNum,
    price: instrument.price,
    stock: instrument.stock,
    isFeatured: instrument.isFeatured,
    description: instrument.description ?? '',
    legend: instrument.legend ?? '',
    specs: specs.length ? specs : [EMPTY_SPEC],
  };
};

/** What the API takes: blank texts become null and the spec rows become a record. */
export const toInstrumentBody = ({
  description,
  legend,
  specs,
  ...instrument
}: InstrumentFormValues): InstrumentBody => {
  const filledSpecs = specs.filter((spec) => spec.label && spec.value);

  return {
    ...instrument,
    description: description || null,
    legend: legend || null,
    specs: filledSpecs.length
      ? Object.fromEntries(filledSpecs.map((spec) => [spec.label, spec.value]))
      : null,
  };
};
