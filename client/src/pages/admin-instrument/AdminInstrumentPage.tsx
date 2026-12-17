import { useParams } from 'react-router';
import { InstrumentForm, InstrumentImages, useAdminInstrument } from '@/features/admin';
import { Badge } from '@/shared/components/ui/Badge';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { ADMIN_ROUTES, instrumentRoute } from '@/shared/constants/routes.constants';

interface EditInstrumentProps {
  id: number;
}

const EditInstrument = ({ id }: EditInstrumentProps) => {
  const { data: instrument, isPending, isError, error, refetch } = useAdminInstrument(id);

  if (isPending) return <Skeleton className="h-96" />;

  if (isError) {
    return (
      <ErrorState
        title="Instrumento não encontrado"
        description={error.message}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <>
      <title>{`${instrument.name} · Painel SilverHand`}</title>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            {instrument.name}
          </h1>
          {instrument.archived && <Badge className="self-start">Arquivado: fora da loja</Badge>}
        </div>
        {!instrument.archived && (
          <ButtonLink to={instrumentRoute(instrument.slug)} variant="ghost" size="sm">
            Ver na loja
          </ButtonLink>
        )}
      </header>
      <InstrumentImages instrument={instrument} />
      <section aria-labelledby="instrument-data-title" className="flex flex-col gap-4">
        <h2 id="instrument-data-title" className="font-display text-xl font-bold text-ink">
          Dados
        </h2>
        {/* A new key remounts the form with the saved values when another instrument opens. */}
        <InstrumentForm key={instrument.id} instrument={instrument} />
      </section>
    </>
  );
};

/** Creates an instrument (/admin/instrumentos/novo) or edits one (/admin/instrumentos/:id). */
export const AdminInstrumentPage = () => {
  const { instrumentId } = useParams();
  const isNew = !instrumentId;
  const id = Number(instrumentId);
  const isValidId = Number.isInteger(id) && id > 0;

  return (
    <div className="flex flex-col gap-8">
      <ButtonLink to={ADMIN_ROUTES.instruments} variant="ghost" size="sm" className="self-start">
        ← Instrumentos
      </ButtonLink>
      {isNew && (
        <>
          <title>Novo instrumento · Painel SilverHand</title>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            Novo instrumento
          </h1>
          <p className="-mt-4 text-smoke">As fotos são adicionadas depois de cadastrar.</p>
          <InstrumentForm />
        </>
      )}
      {!isNew && isValidId && <EditInstrument id={id} />}
      {!isNew && !isValidId && (
        <ErrorState title="Instrumento não encontrado" description="O endereço não é válido." />
      )}
    </div>
  );
};
