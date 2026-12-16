import { useLocation } from 'react-router';

/** Prints the current URL, so tests can assert navigations. */
export const LocationDisplay = () => {
  const { pathname, search } = useLocation();
  return <output data-testid="location">{`${pathname}${search}`}</output>;
};
