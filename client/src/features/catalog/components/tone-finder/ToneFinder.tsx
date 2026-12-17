import { useEffect, useRef, useState, type FormEvent } from 'react';
import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { Button } from '@/shared/components/ui/Button';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { cn } from '@/shared/lib/cn';
import { STYLE_VERDICTS, TONE_QUESTIONS } from '../../data/tone-finder.data';
import type { ToneFinderAnswers } from '../../interfaces/tone-finder.interface';
import { catalogPath } from '../../utils/instrument-url.utils';
import { toneFinderFilters } from '../../utils/tone-finder.utils';

type Selections = Partial<Record<keyof ToneFinderAnswers, string>>;

/** The answers, once every question has one of its own options picked. */
const completeAnswers = (selections: Selections): ToneFinderAnswers | undefined => {
  const isComplete = TONE_QUESTIONS.every((question) =>
    question.options.some((option) => option.value === selections[question.key]),
  );
  // Every value was just checked against the options of its question.
  return isComplete ? (selections as ToneFinderAnswers) : undefined;
};

const optionLabel = (key: keyof ToneFinderAnswers, value: string) =>
  TONE_QUESTIONS.find((question) => question.key === key)?.options.find(
    (option) => option.value === value,
  )?.label;

/**
 * "Qual é o seu som?": four quick questions, one at a time, that end in a catalog link
 * filtered for the person. Nothing is saved; the link itself is the result.
 */
export const ToneFinder = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [selections, setSelections] = useState<Selections>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMovedRef = useRef(false);
  const question = TONE_QUESTIONS[stepIndex];
  const answers = completeAnswers(selections);

  // After moving between steps, focus the new question so screen readers announce it.
  useEffect(() => {
    if (hasMovedRef.current) headingRef.current?.focus();
  }, [stepIndex]);

  const goTo = (nextStep: number) => {
    hasMovedRef.current = true;
    setStepIndex(nextStep);
  };

  const restart = () => {
    setSelections({});
    goTo(0);
  };

  if (!question && answers) {
    const filters = toneFinderFilters(answers);

    return (
      <section aria-labelledby="tone-result-title" className="flex flex-col gap-6">
        <h2
          id="tone-result-title"
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-3xl font-bold tracking-tight text-ink focus-visible:outline-none"
        >
          Achamos o seu som
        </h2>
        <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
          {TONE_QUESTIONS.map((answeredQuestion) => (
            <div key={answeredQuestion.key} className="contents">
              <dt className="text-smoke">{answeredQuestion.title}</dt>
              <dd className="font-semibold text-ink">
                {optionLabel(answeredQuestion.key, answers[answeredQuestion.key])}
              </dd>
            </div>
          ))}
        </dl>
        <JohnnyQuote line={STYLE_VERDICTS[answers.style]} />
        <div className="flex flex-wrap gap-3">
          <ButtonLink to={catalogPath(filters)} size="lg">
            Ver instrumentos para mim
          </ButtonLink>
          <Button variant="ghost" size="lg" onClick={restart}>
            Refazer
          </Button>
        </div>
      </section>
    );
  }

  if (!question) return null;

  const selected = selections[question.key];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selected) goTo(stepIndex + 1);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <p className="text-sm font-semibold tracking-widest text-smoke uppercase">
        Pergunta {stepIndex + 1} de {TONE_QUESTIONS.length}
      </p>
      <div aria-hidden="true" className="h-1 w-full bg-line">
        <div
          className="h-full bg-ember-deep transition-[width] duration-300"
          style={{ width: `${((stepIndex + 1) / TONE_QUESTIONS.length) * 100}%` }}
        />
      </div>
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-3xl font-bold tracking-tight text-ink focus-visible:outline-none"
          >
            {question.title}
          </h2>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {question.options.map((option) => {
            const isSelected = selected === option.value;

            return (
              <label
                key={option.value}
                className={cn(
                  'flex cursor-pointer gap-3 border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ember',
                  isSelected ? 'border-ink bg-paper-muted' : 'border-line hover:border-smoke',
                )}
              >
                <input
                  type="radio"
                  name={question.key}
                  value={option.value}
                  checked={isSelected}
                  onChange={() =>
                    setSelections((current) => ({ ...current, [question.key]: option.value }))
                  }
                  className="mt-1 size-4 accent-ink"
                />
                <span className="flex flex-col">
                  <span className="font-semibold text-ink">{option.label}</span>
                  <span className="text-sm text-smoke">{option.hint}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="flex justify-between gap-3">
        <Button variant="ghost" disabled={stepIndex === 0} onClick={() => goTo(stepIndex - 1)}>
          ← Voltar
        </Button>
        <Button type="submit" disabled={!selected}>
          {stepIndex === TONE_QUESTIONS.length - 1 ? 'Ver o meu som' : 'Próxima →'}
        </Button>
      </div>
    </form>
  );
};
