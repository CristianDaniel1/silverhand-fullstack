import type { DetailFact } from '../interfaces/detail-fact.interface';

interface InstrumentFactsProps {
  facts: DetailFact[];
}

/** Key facts of the instrument in small boxes (strings, category, brand, stock). */
export const InstrumentFacts = ({ facts }: InstrumentFactsProps) => (
  <section aria-labelledby="facts-title" className="flex flex-col gap-3">
    <h2 id="facts-title" className="text-sm font-semibold tracking-widest text-ink uppercase">
      Detalhes
    </h2>
    <dl className="grid grid-cols-2 gap-3">
      {facts.map((fact) => (
        <div key={fact.label} className="border border-line px-4 py-3">
          <dt className="text-xs text-smoke">{fact.label}</dt>
          <dd className="font-semibold text-ember-deep">{fact.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);
