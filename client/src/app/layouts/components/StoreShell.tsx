import type { ReactNode } from 'react';
import { ScrollRestoration } from 'react-router';
import { useAuth } from '@/features/auth';
import { Cart } from '@/features/cart';
import { JukeboxDock } from '@/features/jukebox';
import { IS_DEMO } from '@/shared/config/env';
import { cn } from '@/shared/lib/cn';
import { CONTENT_ID } from '../constants/layout.constants';
import { DemoBanner } from './DemoBanner';
import { Footer } from './Footer';
import { Header } from './Header';
import { NavigationProgress } from './NavigationProgress';
import { SkipLink } from './SkipLink';

interface StoreShellProps {
  contentClassName?: string;
  children: ReactNode;
}

/** Everything around a store page: header, cart drawer, footer and the jukebox. */
export const StoreShell = ({ contentClassName, children }: StoreShellProps) => {
  const { userAuth, isError } = useAuth();
  const isSignedIn = Boolean(userAuth);

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <NavigationProgress />
      <SkipLink />
      <Header />
      <Cart isSignedIn={isSignedIn} isGuest={isError && !isSignedIn} />
      <div id={CONTENT_ID} className={cn('flex-1', contentClassName)}>
        {children}
      </div>
      {IS_DEMO && <DemoBanner />}
      <Footer />
      <JukeboxDock />
      <ScrollRestoration />
    </div>
  );
};
