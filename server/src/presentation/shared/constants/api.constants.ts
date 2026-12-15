/** Every API route lives under this prefix. */
export const API_PREFIX = '/api/v1';

/** Default JSON body limit; images use multipart uploads. */
export const JSON_BODY_LIMIT = '100kb';

/** Cache lifetime of locally served uploads. */
export const UPLOADS_MAX_AGE = '7d';

/** URL path of locally stored uploads (when Cloudinary is not configured). */
export const UPLOADS_ROUTE = '/uploads';
