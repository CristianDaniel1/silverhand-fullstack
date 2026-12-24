import { useRemoveStaticMeta } from '../../hooks/useRemoveStaticMeta';
import { pageTitle } from '../../utils/page-title.utils';

interface PrivatePageMetaProps {
  /** Page title without the store name, which comes first. */
  title: string;
  /** Area of the store named next to it, such as "Painel". */
  section?: string;
}

/** Title of a page that search engines should not list: account, checkout, admin and errors. */
export const PrivatePageMeta = ({ title, section }: PrivatePageMetaProps) => {
  useRemoveStaticMeta();

  return (
    <>
      <title>{pageTitle(title, section)}</title>
      <meta name="robots" content="noindex" />
    </>
  );
};
