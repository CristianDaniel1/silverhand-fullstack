import { useState, type ChangeEvent } from 'react';
import { CameraIcon } from '@/shared/components/icons/CameraIcon';
import { TrashIcon } from '@/shared/components/icons/TrashIcon';
import { Button } from '@/shared/components/ui/Button';
import { ACCEPTED_IMAGE_INPUT } from '@/shared/constants/image.constants';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { cn } from '@/shared/lib/cn';
import { imageFileProblem } from '@/shared/utils/image-file.utils';
import { useRemoveInstrumentImage } from '../hooks/mutations/useRemoveInstrumentImage';
import { useUploadInstrumentImage } from '../hooks/mutations/useUploadInstrumentImage';

interface InstrumentImagesProps {
  instrument: Instrument;
}

/** Gallery of an instrument: the first photo is the cover; photos are added at the end. */
export const InstrumentImages = ({ instrument }: InstrumentImagesProps) => {
  const [fileProblem, setFileProblem] = useState<string>();
  const upload = useUploadInstrumentImage();
  const removal = useRemoveInstrumentImage();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const image = event.target.files?.[0];
    event.target.value = '';
    if (!image) return;

    const problem = imageFileProblem(image);
    setFileProblem(problem);
    if (!problem) upload.mutate({ instrumentId: instrument.id, image });
  };

  return (
    <section aria-labelledby="instrument-images-title" className="flex flex-col gap-4">
      <div>
        <h2 id="instrument-images-title" className="font-display text-xl text-ink">
          Fotos
        </h2>
        <p className="text-sm text-smoke">
          A primeira é a capa, usada no catálogo, no carrinho e nos pedidos. PNG, JPEG ou WEBP até 2
          MB.
        </p>
      </div>

      {instrument.images.length > 0 ? (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {instrument.images.map((image, index) => {
            const isRemoving = removal.isPending && removal.variables?.imageId === image.id;

            return (
              <li key={image.id} className={cn('flex flex-col gap-2', isRemoving && 'opacity-50')}>
                <img
                  src={image.url}
                  alt={image.alt ?? `Foto ${index + 1} de ${instrument.name}`}
                  className="aspect-square w-full border border-line bg-paper-muted object-contain"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-smoke uppercase">
                    {index === 0 ? 'Capa' : `Foto ${index + 1}`}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={removal.isPending}
                    onClick={() =>
                      removal.mutate({ instrumentId: instrument.id, imageId: image.id })
                    }
                    aria-label={`Remover foto ${index + 1}`}
                  >
                    <TrashIcon className="size-5" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="border border-dashed border-line p-6 text-center text-smoke">
          Sem fotos ainda. A loja mostra um espaço vazio no lugar da capa.
        </p>
      )}

      <label
        className={cn(
          'inline-flex cursor-pointer items-center gap-2 self-start rounded-control border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bone',
          'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ember',
          upload.isPending && 'pointer-events-none opacity-60',
        )}
      >
        <input
          type="file"
          className="sr-only"
          accept={ACCEPTED_IMAGE_INPUT}
          onChange={handleFileChange}
          disabled={upload.isPending}
          aria-describedby={fileProblem ? 'instrument-image-problem' : undefined}
        />
        <CameraIcon className="size-5" />
        {upload.isPending ? 'Enviando…' : 'Adicionar foto'}
      </label>
      {fileProblem && (
        <p id="instrument-image-problem" role="alert" className="text-sm font-medium text-danger">
          {fileProblem}
        </p>
      )}
    </section>
  );
};
