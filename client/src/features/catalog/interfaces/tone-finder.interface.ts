import type { CatalogCategory } from './catalog-filters.interface';

export type ToneStyle = 'classico' | 'pesado' | 'blues' | 'acustico';

export type ToneLevel = 'comecando' | 'tocando' | 'palco';

export type ToneBudget = 'ate-2000' | '2000-6000' | '6000-12000' | 'acima-12000';

/** Everything the quiz asks, once answered. */
export interface ToneFinderAnswers {
  instrument: CatalogCategory;
  style: ToneStyle;
  level: ToneLevel;
  budget: ToneBudget;
}

export interface ToneOption<Value extends string> {
  value: Value;
  label: string;
  hint: string;
}

/** One question of the quiz; `key` is the answer it fills. */
export type ToneQuestion = {
  [Key in keyof ToneFinderAnswers]: {
    key: Key;
    title: string;
    options: ToneOption<ToneFinderAnswers[Key]>[];
  };
}[keyof ToneFinderAnswers];
