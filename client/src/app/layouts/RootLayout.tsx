import { Outlet } from 'react-router';
import { StoreShell } from './components/StoreShell';

/** Store layout, with the current page inside. */
export const RootLayout = () => (
  <StoreShell>
    <Outlet />
  </StoreShell>
);
