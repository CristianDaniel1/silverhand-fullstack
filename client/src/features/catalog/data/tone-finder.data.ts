import type { CatalogFilters } from '../interfaces/catalog-filters.interface';
import type {
  ToneBudget,
  ToneLevel,
  ToneQuestion,
  ToneStyle,
} from '../interfaces/tone-finder.interface';

/** The quiz, in order. */
export const TONE_QUESTIONS: ToneQuestion[] = [
  {
    key: 'instrument',
    title: 'O que vai pendurar no ombro?',
    options: [
      { value: 'guitarra', label: 'Guitarra', hint: 'Riffs, solos e distorção' },
      { value: 'contrabaixo', label: 'Contrabaixo', hint: 'O chão onde a banda pisa' },
      { value: 'violao', label: 'Violão', hint: 'Roda de amigos ou palco acústico' },
    ],
  },
  {
    key: 'style',
    title: 'Qual é o seu som?',
    options: [
      { value: 'classico', label: 'Rock clássico', hint: 'Zeppelin, Stones, Queen' },
      { value: 'pesado', label: 'Hard rock e metal', hint: 'Volume no talo' },
      { value: 'blues', label: 'Blues e jazz', hint: 'Menos notas, mais alma' },
      { value: 'acustico', label: 'Acústico, folk e MPB', hint: 'Madeira e voz' },
    ],
  },
  {
    key: 'level',
    title: 'Onde você está na estrada?',
    options: [
      { value: 'comecando', label: 'Começando agora', hint: 'Mostro os mais em conta primeiro' },
      { value: 'tocando', label: 'Já toco faz tempo', hint: 'Mostro as novidades primeiro' },
      { value: 'palco', label: 'Vivo no palco', hint: 'Mostro os topo de linha primeiro' },
    ],
  },
  {
    key: 'budget',
    title: 'Quanto cabe no bolso?',
    options: [
      { value: 'ate-2000', label: 'Até R$ 2.000', hint: 'Para começar bem' },
      { value: '2000-6000', label: 'R$ 2.000 a R$ 6.000', hint: 'O meio do caminho' },
      { value: '6000-12000', label: 'R$ 6.000 a R$ 12.000', hint: 'Instrumento para anos' },
      { value: 'acima-12000', label: 'Acima de R$ 12.000', hint: 'Lenda na parede' },
    ],
  },
];

/** Price range of each budget, in reais. */
export const BUDGET_PRICE_RANGES: Record<
  ToneBudget,
  Pick<CatalogFilters, 'minPrice' | 'maxPrice'>
> = {
  'ate-2000': { maxPrice: 2000 },
  '2000-6000': { minPrice: 2000, maxPrice: 6000 },
  '6000-12000': { minPrice: 6000, maxPrice: 12000 },
  'acima-12000': { minPrice: 12000 },
};

/** Catalog order for each level: beginners see the cheaper ones first. */
export const LEVEL_SORTS: Record<ToneLevel, CatalogFilters['sort']> = {
  comecando: 'price_asc',
  tocando: 'newest',
  palco: 'price_desc',
};

/** Johnny's verdict for each style. */
export const STYLE_VERDICTS: Record<ToneStyle, string> = {
  classico: 'Clássico nunca sai de moda. Só os ternos.',
  pesado: 'Volume no talo e os vizinhos que lutem. Gostei de você.',
  blues: 'Três acordes e a verdade. É assim que se começa uma revolução.',
  acustico: 'Sem tomada, sem desculpa. Só você e a madeira.',
};
