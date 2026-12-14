import { useState } from 'react';
import { CaretLeftIcon } from './icons/CaretLeftIcon.tsx';
import { CaretRightIcon } from './icons/CaretRightIcon.tsx';
import { images } from '../data.ts';
import { useAuth } from '../hooks/queries/useAuth.ts';
import johnnyImg from '../assets/johnny.webp';
import johnnyImgMobile from '../assets/johnny-mobile.jpg';

export const ImageSlider = () => {
  const { userAuth, isPending } = useAuth(false);
  const [imageIndex, setImageIndex] = useState(0);

  function handlePrevImage() {
    setImageIndex((currIndex) => (currIndex === 0 ? images.length - 1 : currIndex - 1));
  }

  function handleNextImage() {
    setImageIndex((currIndex) => (currIndex === images.length - 1 ? 0 : currIndex + 1));
  }

  return (
    <div className="relative flex h-[65vh] w-full overflow-clip sm:h-[85vh]">
      {userAuth && (
        <>
          <img
            src={johnnyImg}
            alt="Johnny Silverhand"
            className="brightness-animation z-[-1] hidden aspect-video h-full w-full flex-shrink-0 flex-grow-0 bg-black object-cover duration-500 ease-in-out sm:inline-block"
            style={{ translate: `${-100 * imageIndex}%` }}
          />
          <img
            src={johnnyImgMobile}
            alt="Johnny Silverhand Mobile"
            className="brightness-animation z-[-1] aspect-video h-full w-full flex-shrink-0 flex-grow-0 bg-black object-cover duration-500 ease-in-out sm:hidden"
            style={{ translate: `${-100 * imageIndex}%` }}
          />
        </>
      )}
      {isPending && (
        <div className="z-[-1] aspect-video h-full w-full flex-shrink-0 flex-grow-0 bg-black object-cover"></div>
      )}
      {!isPending &&
        images.map((image) => (
          <img
            key={image.id}
            src={image.img}
            alt={image.alt}
            className="z-[-1] aspect-video h-full w-full flex-shrink-0 flex-grow-0 object-cover duration-500 ease-in-out"
            style={{ translate: `${-100 * imageIndex}%` }}
          />
        ))}
      <div className="absolute flex h-full w-full items-end justify-between pb-6 sm:items-center sm:px-5 sm:pb-0">
        <button
          className="rounded-md bg-transparent p-3 text-white duration-200 hover:text-primary active:text-white"
          aria-label="passar para imagem da esquerda"
          onClick={handlePrevImage}
        >
          <CaretLeftIcon />
        </button>
        <button
          className="rounded-md bg-transparent p-3 text-white duration-200 hover:text-primary active:text-white"
          aria-label="passar para a próxima imagem"
          onClick={handleNextImage}
        >
          <CaretRightIcon />
        </button>
      </div>
      <div className="max-container padding-x absolute bottom-0 left-0 right-0 top-0 z-[-1] grid h-full w-full items-end font-merry">
        <div className="max-container padding-y w-full">
          <div className="txt-shadow flex animate-[opacity_0.5s_ease-in-out_backwards] justify-end pb-2 text-2xl font-medium text-slate-100 sm:text-4xl">
            Hand's On
          </div>
          <h1 className="txt-shadow flex animate-[opacity_0.5s_0.3s_ease-in-out_backwards] justify-end pb-4 text-4xl font-light text-white sm:pb-0 sm:text-6xl lg:text-8xl">
            <div>
              Silver
              <span className="text-primary">Hand</span>
            </div>
          </h1>
        </div>
      </div>
    </div>
  );
};
