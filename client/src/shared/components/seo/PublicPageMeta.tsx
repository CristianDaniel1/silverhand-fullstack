import { SITE_URL } from '../../config/env';
import { SITE_NAME } from '../../constants/site.constants';

interface PublicPageMetaProps {
  /** Page title without the store name, which is appended. */
  title: string;
  description: string;
  /** Path of the canonical version of the page, such as "/instrumentos". */
  path: string;
  /** Image shown when the page is shared (absolute URL or path). */
  image?: string;
}

const absoluteUrl = (pathOrUrl: string) =>
  pathOrUrl.startsWith('http') ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;

/**
 * Title, description, canonical link and Open Graph tags of a public page. React 19 moves
 * them into <head>. Filter and tracking params stay out of the canonical link, so search
 * engines index one version of each page.
 */
export const PublicPageMeta = ({ title, description, path, image }: PublicPageMetaProps) => {
  const fullTitle = `${title} · ${SITE_NAME}`;
  const url = absoluteUrl(path);

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={absoluteUrl(image)} />}
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
    </>
  );
};
