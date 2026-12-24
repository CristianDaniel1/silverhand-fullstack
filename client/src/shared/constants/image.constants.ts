/** Largest image the API accepts (keep in sync with the server's MAX_IMAGE_BYTES). */
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

/** Image types the API accepts. */
export const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

/** The same types, for the `accept` attribute of a file input. */
export const ACCEPTED_IMAGE_INPUT = ACCEPTED_IMAGE_TYPES.join(',');
