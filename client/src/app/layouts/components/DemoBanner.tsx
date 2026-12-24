import { DEMO_STORAGE_KEY, REPOSITORY_URL } from '@/shared/constants/demo.constants';
import { reportError } from '@/shared/lib/report-error';
import { useIsDemoStorageFull } from '../hooks/useIsDemoStorageFull';
import { DEMO_BANNER_LINK_CLASSES } from '../styles/layout.styles';

/** Clears the demo's saved data and reloads: the mock API starts over from the seed. */
const resetDemo = () => {
  try {
    localStorage.removeItem(DEMO_STORAGE_KEY);
  } catch (error) {
    reportError('demo: reset', error);
  }
  window.location.reload();
};

/** Demo builds only: says the data stays in this browser, links the code and resets. */
export const DemoBanner = () => {
  const isStorageFull = useIsDemoStorageFull();

  return (
    <div className="border-t border-line bg-paper-muted text-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm sm:px-6 lg:px-8">
        <p>
          <strong>Modo demo:</strong> nada é real e seus dados ficam só neste navegador.{' '}
          <a
            href={REPOSITORY_URL}
            target="_blank"
            rel="noreferrer"
            className={DEMO_BANNER_LINK_CLASSES}
          >
            Ver o código
          </a>
        </p>
        <button type="button" onClick={resetDemo} className={DEMO_BANNER_LINK_CLASSES}>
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
