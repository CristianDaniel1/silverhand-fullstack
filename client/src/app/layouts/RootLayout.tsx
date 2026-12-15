import { Outlet } from 'react-router';
import { useAuth } from '@/features/auth';
import { Cart } from '@/features/cart';
import { Footer } from '@/shared/components/layout/Footer';
import { ScrollToTop } from '@/shared/components/layout/ScrollToTop';
import { Header } from './components/Header';

/** Store layout: header, cart drawer and footer around the page. */
export const RootLayout = () => {
  const { isError: isGuest } = useAuth();

  return (
    <>
      <Header />
      <ScrollToTop />
      <Cart isGuest={isGuest} />
      <Outlet />
      <Footer />
    </>
  );
};
