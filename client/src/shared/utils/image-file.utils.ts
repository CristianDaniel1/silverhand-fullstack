import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_BYTES } from '../constants/image.constants';

/**
 * Checks a photo before sending it, with the same rules as the API.
 *
 * @returns Why the file cannot be sent, or undefined when it can.
 */
export const imageFileProblem = (file: File): string | undefined => {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) return 'Envie uma imagem PNG, JPEG ou WEBP.';
  if (file.size > MAX_IMAGE_BYTES) return 'A imagem passa de 2 MB. Reduza e tente de novo.';
  return undefined;
};
