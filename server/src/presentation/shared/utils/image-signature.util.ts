const PNG_SIGNATURE = Buffer.from('89504e470d0a1a0a', 'hex');
const JPEG_SIGNATURE = Buffer.from('ffd8ff', 'hex');

const startsWith = (file: Buffer, signature: Buffer) =>
  file.subarray(0, signature.length).equals(signature);

/** A WEBP file is a RIFF container with "WEBP" after the 4 bytes of its size. */
const isWebp = (file: Buffer) =>
  file.toString('latin1', 0, 4) === 'RIFF' && file.toString('latin1', 8, 12) === 'WEBP';

const SIGNATURE_CHECKS: Record<string, (file: Buffer) => boolean> = {
  'image/png': (file) => startsWith(file, PNG_SIGNATURE),
  'image/jpeg': (file) => startsWith(file, JPEG_SIGNATURE),
  'image/webp': isWebp,
};

/** Whether the first bytes of a file match the type the client declared. */
export const matchesImageType = (file: Buffer, mimeType: string): boolean =>
  SIGNATURE_CHECKS[mimeType]?.(file) ?? false;
