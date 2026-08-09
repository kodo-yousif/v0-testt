'use client';

import ToyotaButton from '@/components/general/toyota-button';
import { FunctionComponent, useCallback } from 'react';
import { TransitionedImages } from '@/components/general/transitioned-images';
import { useTranslations } from 'next-intl';
import GalleryModal from './gallery-modal';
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

const RectangularGridDesktop: FunctionComponent<Props> = ({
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
    <div className="standard-padding container hidden lg:block [&_.image-tile]:transition [&_.image-tile]:duration-300 [&_.image-tile]:hover:scale-102">
      <div className="paragraph mt-1 mb-16 flex items-center justify-between gap-16">
        <div
          className="paragraph"
          dangerouslySetInnerHTML={{ __html: description || '' }}
        />

        <GalleryModal id={id} images={allImages}>
          <ToyotaButton
            variant="outline"
            text={t('view gallery')}
            className="border-primary"
          />
        </GalleryModal>
      </div>

      <div className="grid aspect-1520/806 w-full grid-cols-[28%_1fr_28%] grid-rows-3 gap-2 overflow-hidden">
        {/* Left column */}
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          id={`${id}-mobile`}
          images={mobileImages}
          imageProps={imageProps}
          interval={getRandomTime(6, 30)}
          initialIndex={mobileImageIndex++}
          className="col-start-1 row-span-2 row-start-1 overflow-hidden"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          id={`${id}-video`}
          images={videoImages}
          imageProps={imageProps}
          interval={getRandomTime(6, 30)}
          initialIndex={videoImageIndex++}
          className="col-start-1 row-start-3 overflow-hidden"
        />

        {/* Middle column */}
        <div className="col-start-2 row-start-1 flex gap-2">
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            id={`${id}-video`}
            images={videoImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            initialIndex={videoImageIndex++}
            className="h-full flex-[33%] shrink-0"
          />
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            id={`${id}-square`}
            images={squareImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            initialIndex={squareImageIndex++}
            className="h-full flex-1"
          />
        </div>
        <div className="col-start-2 row-start-2 flex gap-2">
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            id={`${id}-square`}
            images={squareImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            initialIndex={squareImageIndex++}
            className="size-full"
          />
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            id={`${id}-video`}
            images={videoImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            initialIndex={videoImageIndex++}
            className="aspect-416/264 h-full"
          />
        </div>
        <div className="col-start-2 row-start-3 flex gap-2">
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            id={`${id}-video`}
            images={videoImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            initialIndex={videoImageIndex++}
            className="aspect-416/264 h-full"
          />
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            id={`${id}-square`}
            images={squareImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            initialIndex={squareImageIndex++}
            className="size-full"
          />
        </div>

        {/* Right column */}
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          id={`${id}-video`}
          images={videoImages}
          imageProps={imageProps}
          interval={getRandomTime(6, 30)}
          initialIndex={videoImageIndex++}
          className="col-start-3 row-start-1 overflow-hidden"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          id={`${id}-mobile`}
          images={mobileImages}
          imageProps={imageProps}
          interval={getRandomTime(6, 30)}
          initialIndex={mobileImageIndex++}
          className="col-start-3 row-span-2 row-start-2 overflow-hidden"
        />
      </div>
    </div>
  );
};

export default RectangularGridDesktop;
