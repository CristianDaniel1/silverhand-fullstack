import { z } from 'zod';

const CATEGORY_CODES = ['GUITARRA', 'CONTRABAIXO', 'VIOLAO'] as const;

const SpecRowSchema = z.object({
  label: z.string().trim().max(40, 'Use até 40 caracteres'),
  value: z.string().trim().max(120, 'Use até 120 caracteres'),
});

/** Rows are "Corpo: Mogno"; a row is either complete or empty, and names do not repeat. */
const SpecsSchema = z.array(SpecRowSchema).superRefine((specs, context) => {
  const seenLabels = new Set<string>();

  specs.forEach((spec, index) => {
    if (spec.label && !spec.value) {
      context.addIssue({ code: 'custom', path: [index, 'value'], message: 'Informe o valor' });
    }
    if (!spec.label && spec.value) {
      context.addIssue({ code: 'custom', path: [index, 'label'], message: 'Informe o nome' });
    }

    const label = spec.label.toLowerCase();
    if (label && seenLabels.has(label)) {
      context.addIssue({ code: 'custom', path: [index, 'label'], message: 'Nome repetido' });
    }
    seenLabels.add(label);
  });
});

/** The select starts empty (""), which reads as "not chosen yet". */
const CategorySchema = z.preprocess(
  (category) => category || undefined,
  z.enum(CATEGORY_CODES, { error: 'Escolha a categoria' }),
);

export const InstrumentFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe o nome (ao menos 2 letras)')
    .max(100, 'Use até 100 caracteres'),
  brand: z.string().trim().min(1, 'Informe a marca').max(60, 'Use até 60 caracteres'),
  category: CategorySchema,
  stringNum: z
    .number({ error: 'Informe o número de cordas' })
    .int('Use um número inteiro')
    .min(1, 'Ao menos 1 corda')
    .max(12, 'No máximo 12 cordas'),
  price: z.number({ error: 'Informe o preço' }).positive('O preço deve ser maior que zero'),
  stock: z
    .number({ error: 'Informe o estoque' })
    .int('Use um número inteiro')
    .min(0, 'O estoque não pode ser negativo'),
  isFeatured: z.boolean(),
  description: z.string().trim().max(2000, 'Use até 2000 caracteres'),
  legend: z.string().trim().max(500, 'Use até 500 caracteres'),
  specs: SpecsSchema,
});

export type InstrumentFormInput = z.input<typeof InstrumentFormSchema>;

export type InstrumentFormValues = z.output<typeof InstrumentFormSchema>;
