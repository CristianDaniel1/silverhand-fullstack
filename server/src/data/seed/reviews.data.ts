// Sample reviews, generated from fixed numbers so every seed (and the demo export) gets the
// same ones. Reviews point at instruments and reviewers by position, so the database seed
// and the demo can each map them to their own records.

export interface SeedReview {
  instrumentIndex: number;
  reviewerIndex: number;
  rating: number;
  comment: string | null;
  daysAgo: number;
}

/** A past delivered order that backs a reviewer's reviews (only buyers may review). */
export interface SeedPurchase {
  reviewerIndex: number;
  instrumentIndexes: number[];
  daysAgo: number;
}

/** E-mails of the seed customers who write the sample reviews (all fictional). */
export const REVIEWER_EMAILS = [
  'carlos.santos@email.com',
  'mariana.oliveira@email.com',
  'pedro.almeida@email.com',
  'ricardo.lima@email.com',
  'fernanda.ribeiro@email.com',
  'lucas.barbosa@email.com',
];

/** How many reviews each instrument gets, repeated along the catalog; zeros show the empty state. */
const REVIEWS_PER_INSTRUMENT = [3, 5, 2, 4, 0, 1, 3, 2, 5, 0, 4, 2];

/** Out of 20 reviews: 9 give 5 stars, 6 give 4, 3 give 3, 1 gives 2 and 1 gives 1. */
const RATING_POOL = [5, 5, 5, 5, 5, 5, 5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 3, 3, 2, 1];

/** One in this many reviews has only the stars, without a comment. */
const NO_COMMENT_EVERY = 5;

/** Instruments bought together in one sample order. */
const ITEMS_PER_PURCHASE = 3;

const MAX_DAYS_AGO = 120;

/** Days between a purchase and its oldest review. */
const PURCHASE_LEAD_DAYS = 10;

const COMMENTS_BY_RATING: Record<number, string[]> = {
  5: [
    'Timbre absurdo. Liguei no amplificador e os vizinhos já sabiam que tinha banda nova no prédio.',
    'Acabamento impecável e regulagem perfeita de fábrica. Não precisei mexer em nada.',
    'Melhor compra que fiz esse ano. Braço confortável e afinação que não sai do lugar.',
    'Chegou bem embalado e antes do prazo. Som encorpado, sustain lindo.',
    'Toco há 15 anos e esse instrumento me surpreendeu. Vale cada centavo.',
    'Perfeito para ensaio e para palco. Já levei em dois shows sem nenhum problema.',
    'Visual matador e som à altura. Recomendo de olhos fechados.',
    'Captação limpa, sem ruído, e muita definição nos graves.',
  ],
  4: [
    'Muito bom pelo preço. Só troquei as cordas, que vieram um pouco duras.',
    'Som excelente; a regulagem precisou de um ajuste pequeno na ação das cordas.',
    'Bonito e bem construído. Achei um pouco pesado para shows longos.',
    'Ótimo custo-benefício. O case poderia ser melhor, mas o instrumento é ótimo.',
    'Afinação estável e timbre versátil. Só a entrega que demorou um pouco.',
    'Atendeu o que eu esperava. Bom para quem está subindo de nível.',
  ],
  3: [
    'Cumpre o papel, mas esperava um pouco mais de sustain.',
    'Bom instrumento, mas precisou de regulagem logo na chegada.',
    'Som ok para estudar em casa. Para palco eu trocaria os captadores.',
    'Acabamento com um detalhe pequeno na lateral. O som compensa.',
    'Mediano. Nada de errado, nada de especial.',
  ],
  2: [
    'Os trastes vieram com as pontas ásperas e tive que levar no luthier.',
    'Esperava mais pelo preço. A afinação desce depois de meia hora tocando.',
  ],
  1: ['Veio com o braço empenado. A troca foi rápida, mas a experiência não foi boa.'],
};

/** Small deterministic pseudo-random generator (mulberry32): same seed, same sequence. */
const createRandom = (seed: number) => {
  let state = seed;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
};

const pickFrom = <Item>(list: readonly Item[], random: () => number): Item => {
  const item = list[Math.floor(random() * list.length)];
  if (item === undefined) throw new Error('Cannot pick from an empty list');
  return item;
};

/**
 * Builds the sample reviews: each instrument gets its share of reviews, each from a
 * different reviewer, mostly rated from 3 to 5 stars.
 *
 * @param instrumentCount - Instruments in the seed catalog.
 * @param reviewerCount - Customers available to write reviews.
 */
export const buildSeedReviews = (instrumentCount: number, reviewerCount: number): SeedReview[] => {
  const random = createRandom(2077);
  const reviews: SeedReview[] = [];

  for (let instrumentIndex = 0; instrumentIndex < instrumentCount; instrumentIndex++) {
    const wanted = REVIEWS_PER_INSTRUMENT[instrumentIndex % REVIEWS_PER_INSTRUMENT.length] ?? 0;
    const count = Math.min(wanted, reviewerCount);

    for (let position = 0; position < count; position++) {
      const rating = pickFrom(RATING_POOL, random);
      const hasComment = Math.floor(random() * NO_COMMENT_EVERY) !== 0;
      const comments = COMMENTS_BY_RATING[rating] ?? [];

      reviews.push({
        instrumentIndex,
        reviewerIndex: (instrumentIndex * 2 + position) % reviewerCount,
        rating,
        comment: hasComment && comments.length ? pickFrom(comments, random) : null,
        daysAgo: 1 + Math.floor(random() * MAX_DAYS_AGO),
      });
    }
  }

  return reviews;
};

/**
 * Groups each reviewer's reviewed instruments into past delivered orders, a few
 * instruments per order, placed before the oldest review of the group.
 *
 * @param reviews - Reviews from buildSeedReviews.
 */
export const buildSeedPurchases = (reviews: SeedReview[]): SeedPurchase[] => {
  const reviewsByReviewer = new Map<number, SeedReview[]>();
  for (const review of reviews) {
    const reviewerReviews = reviewsByReviewer.get(review.reviewerIndex) ?? [];
    reviewsByReviewer.set(review.reviewerIndex, [...reviewerReviews, review]);
  }

  const purchases: SeedPurchase[] = [];

  for (const [reviewerIndex, reviewerReviews] of reviewsByReviewer) {
    for (let start = 0; start < reviewerReviews.length; start += ITEMS_PER_PURCHASE) {
      const group = reviewerReviews.slice(start, start + ITEMS_PER_PURCHASE);
      const oldestReview = Math.max(...group.map((review) => review.daysAgo));

      purchases.push({
        reviewerIndex,
        instrumentIndexes: group.map((review) => review.instrumentIndex),
        daysAgo: oldestReview + PURCHASE_LEAD_DAYS,
      });
    }
  }

  return purchases;
};
