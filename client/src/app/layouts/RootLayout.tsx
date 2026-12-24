import { Outlet, ScrollRestoration } from 'react-router';
import { useAuth } from '@/features/auth';
import { Cart } from '@/features/cart';
import { JukeboxDock } from '@/features/jukebox';
import { IS_DEMO } from '@/shared/constants/demo.constants';
import { DemoBanner } from './components/DemoBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';

/** Store layout: header, cart drawer, footer and the jukebox around the page. */
export const RootLayout = () => {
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
      <div id="conteudo" className="flex-1">
        <Outlet />
      </div>
      {/* At the bottom, not over the header, so the page opens as the real store would. */}
      {IS_DEMO && <DemoBanner />}
      <Footer />
      <JukeboxDock />
      <ScrollRestoration />
    </div>
  );
};
