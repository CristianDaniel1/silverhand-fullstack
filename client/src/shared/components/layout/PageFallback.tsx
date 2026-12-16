import { Spinner } from '../ui/Spinner';

/** Placeholder shown while a lazy page or its loader is pending. */
export const PageFallback = () => (
  <div className="flex min-h-dvh items-center justify-center bg-paper text-ember-deep">
    <Spinner label="Carregando a página" className="scale-150" />
  </div>
);
