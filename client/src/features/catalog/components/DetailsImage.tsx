import { useState } from 'react';
import { cn } from '@/shared/lib/cn';
import { GALLERY_THUMBNAIL_CLASSES } from '../styles/catalog.styles';

interface DetailsImageProps {
  image: string;
  name: string;
}

export const DetailsImage = ({ image, name }: DetailsImageProps) => {
  const [classImg, setClassImg] = useState('');

  return (
    <div className="relative aspect-square h-full w-full animate-[opacity_0.5s_ease-in-out_backwards] shadow-lg">
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <button type="button" className={GALLERY_THUMBNAIL_CLASSES} onClick={() => setClassImg('')}>
          <img src={image} alt={name} className="aspect-square" />
        </button>
        <button
          type="button"
          className={GALLERY_THUMBNAIL_CLASSES}
          onClick={() => setClassImg('instrument-2')}
        >
          <img src={image} alt={name} className="aspect-square instrument-btn-2" />
        </button>
        <button
          type="button"
          className={GALLERY_THUMBNAIL_CLASSES}
          onClick={() => setClassImg('instrument-3')}
        >
          <img src={image} alt={name} className="aspect-square instrument-btn-3" />
        </button>
      </div>
      <div className="h-full w-full overflow-clip">
        <img
          src={image}
          alt={name}
          className={cn('aspect-square h-full w-full object-cover', classImg)}
        />
      </div>
    </div>
  );
};
