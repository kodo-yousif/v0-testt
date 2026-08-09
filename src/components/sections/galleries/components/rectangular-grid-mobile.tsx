'use client';

import { FunctionComponent, useCallback } from 'react';
import ToyotaButton from '@/components/general/toyota-button';
import GalleryModal from './gallery-modal';
import { TransitionedImages } from '@/components/general/transitioned-images';
import { useTranslations } from 'next-intl';
import getRandomTime from '@/lib/get-random-time';
import { useGalleryModal } from '@/store/use-gallery-modal';

const imageProps = {
  priority: true,
};

type Props = {
  id: string;
  allImages: string[];
  description?: string;
  videoImages: string[];
  mobileImages: string[];
  squareImages: string[];
};

const RectangularGridMobile: FunctionComponent<Props> = ({
  id,
  allImages,
  description,
  videoImages,
  mobileImages,
  squareImages,
}) => {
  const t = useTranslations('General');
  const openAt = useGalleryModal(s => s.openAt);

  const handleImageClick = useCallback(
    (image: string) => {
      const index = allImages.indexOf(image);
      openAt(`${id}-modal`, index >= 0 ? index : 0);
    },
    [allImages, id, openAt]
  );

  let videoImageIndex = 0;
  let mobileImageIndex = 0;
  let squareImageIndex = 0;

  return (
    <div>
      <div className="standard-padding mt-5 flex h-full gap-2 lg:hidden">
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-mobile`}
            imageProps={imageProps}
            images={mobileImages}
            interval={getRandomTime(6, 30)}
            className="aspect-3/4 w-full"
            initialIndex={mobileImageIndex++}
          />
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-square`}
            imageProps={imageProps}
            images={squareImages}
            interval={getRandomTime(6, 30)}
            className="aspect-square w-full"
            initialIndex={squareImageIndex++}
          />
        </div>
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-mobile`}
            imageProps={imageProps}
            images={mobileImages}
            interval={getRandomTime(6, 30)}
            className="size-full"
            initialIndex={mobileImageIndex++}
          />
        </div>
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-mobile`}
            imageProps={imageProps}
            images={mobileImages}
            interval={getRandomTime(6, 30)}
            className="size-full"
            initialIndex={mobileImageIndex++}
          />
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-video`}
            imageProps={imageProps}
            images={videoImages}
            interval={getRandomTime(6, 30)}
            className="aspect-video w-full shrink-0"
            initialIndex={videoImageIndex++}
          />
        </div>
      </div>
      <div className="standard-padding mt-4 flex flex-col justify-center lg:hidden">
        <div
          className="paragraph text-[#1e1e1e]"
          dangerouslySetInnerHTML={{ __html: description || '' }}
        />

        <GalleryModal id={id} images={allImages}>
          <ToyotaButton
            variant="outline"
            text={t('view gallery')}
            className="mx-auto mt-7"
          />
        </GalleryModal>
      </div>
    </div>
  );
};

export default RectangularGridMobile;
