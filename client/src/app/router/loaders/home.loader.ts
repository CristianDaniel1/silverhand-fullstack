import { redirect, type LoaderFunctionArgs } from 'react-router';
import { ROUTES } from '@/shared/constants/routes.constants';

/** The catalog used to live on the home page: old filtered links (/?categoria=) move to it. */
export const homeLoader = ({ request }: LoaderFunctionArgs) => {
  const { search } = new URL(request.url);
  return search ? redirect(`${ROUTES.catalog}${search}`) : null;
};
