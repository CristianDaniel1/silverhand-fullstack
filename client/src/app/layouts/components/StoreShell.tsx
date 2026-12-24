import type { ReactNode } from 'react';
import { ScrollRestoration } from 'react-router';
import { useAuth } from '@/features/auth';
import { Cart } from '@/features/cart';
import { JukeboxDock } from '@/features/jukebox';
import { IS_DEMO } from '@/shared/constants/demo.constants';
import { cn } from '@/shared/lib/cn';
import { DemoBanner } from './DemoBanner';
import { Footer } from './Footer';
import { Header } from './Header';

interface StoreShellProps {
  contentClassName?: string;
  children: ReactNode;
}

/** Everything around a store page: header, cart drawer, footer and the jukebox. */
export const StoreShell = ({ contentClassName, children }: StoreShellProps) => {
  const { isError: isGuest } = useAuth();

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <a
        href="#conteudo"
        className="sr-only z-50 bg-ember px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <Cart isGuest={isGuest} />
      <div id="conteudo" className={cn('flex-1', contentClassName)}>
        {children}
      </div>
      {IS_DEMO && <DemoBanner />}
      <Footer />
      <JukeboxDock />
      <ScrollRestoration />
    </div>
  );
};
