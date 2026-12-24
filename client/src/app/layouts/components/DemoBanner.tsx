import { useEffect, useState } from 'react';
import {
  DEMO_STORAGE_FULL_EVENT,
  DEMO_STORAGE_KEY,
  REPOSITORY_URL,
} from '@/shared/constants/demo.constants';

const LINK_CLASS_NAME =
  'font-semibold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-ink';

/** Clears the demo's saved data and reloads: the mock API starts over from the seed. */
const resetDemo = () => {
  try {
    localStorage.removeItem(DEMO_STORAGE_KEY);
  } catch {
    // Nothing was saved, so a reload is already a fresh demo.
  }
  window.location.reload();
};

/** Whether the demo's latest changes could not be saved in the browser. */
const useIsDemoStorageFull = () => {
  const [isStorageFull, setIsStorageFull] = useState(false);

  useEffect(() => {
    const handleStorageFull = (event: Event) => {
      if (event instanceof CustomEvent) setIsStorageFull(event.detail === true);
    };
    window.addEventListener(DEMO_STORAGE_FULL_EVENT, handleStorageFull);
    return () => window.removeEventListener(DEMO_STORAGE_FULL_EVENT, handleStorageFull);
  }, []);

  return isStorageFull;
};

/** Demo builds only: says the data stays in this browser, links the code and resets. */
export const DemoBanner = () => {
  const isStorageFull = useIsDemoStorageFull();

  return (
    <div className="border-t border-line bg-paper-muted text-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm sm:px-6 lg:px-8">
        <p>
          <strong>Modo demo:</strong> nada é real e seus dados ficam só neste navegador.{' '}
          <a href={REPOSITORY_URL} target="_blank" rel="noreferrer" className={LINK_CLASS_NAME}>
            Ver o código
          </a>
        </p>
        <button type="button" onClick={resetDemo} className={LINK_CLASS_NAME}>
          Resetar demo
        </button>
        <p role="status" className="w-full empty:hidden">
          {isStorageFull &&
            'O espaço do navegador acabou: as últimas mudanças somem ao recarregar. Remova fotos ou resete a demo para liberar espaço.'}
        </p>
      </div>
    </div>
  );
};
