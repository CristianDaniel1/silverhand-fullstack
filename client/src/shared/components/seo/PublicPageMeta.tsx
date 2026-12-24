import { DEFAULT_SHARE_IMAGE, SITE_NAME } from '../../constants/site.constants';
import { useRemoveStaticMeta } from '../../hooks/useRemoveStaticMeta';
import { absoluteUrl } from '../../utils/absolute-url.utils';
import { pageTitle } from '../../utils/page-title.utils';

interface PublicPageMetaProps {
  /** Page title without the store name, which comes first. */
  title: string;
  description: string;
  /** Path of the canonical version of the page, such as "/instrumentos". */
  path: string;
  /** Image shown when the page is shared (absolute URL or path). */
  image?: string;
}

/**
 * Title, description, canonical link and Open Graph tags of a public page. React 19 moves
 * them into <head>. Filter and tracking params stay out of the canonical link, so search
 * engines index one version of each page.
 */
export const PublicPageMeta = ({
  title,
  description,
  path,
  image = DEFAULT_SHARE_IMAGE,
}: PublicPageMetaProps) => {
  useRemoveStaticMeta();
  const fullTitle = pageTitle(title);
  const url = absoluteUrl(path);

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteUrl(image)} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
};
