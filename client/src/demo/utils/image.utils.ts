/** Longest side of a photo kept by the demo; small enough for localStorage. */
const MAX_IMAGE_SIDE = 800;

const readAsDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('Falha ao ler a imagem'));
    reader.readAsDataURL(blob);
  });

/**
 * An uploaded photo as a small WebP data URL: the demo has no storage server, so photos are
 * kept inside its own data in this browser.
 */
export const toStoredImage = async (file: File): Promise<string> => {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = new OffscreenCanvas(
    Math.round(bitmap.width * scale),
    Math.round(bitmap.height * scale),
  );
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await canvas.convertToBlob({ type: 'image/webp', quality: 0.8 });
  return readAsDataUrl(blob);
};

/** The image of a multipart request, checked like the API does. */
export const readUploadedImage = async (request: Request): Promise<File | undefined> => {
  const formData = await request.formData();
  const image = formData.get('image');
  return image instanceof File ? image : undefined;
};
