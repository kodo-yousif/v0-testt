'use client';

import { FunctionComponent, useCallback, useMemo } from 'react';
import ToyotaButton from '@/components/general/toyota-button';
import GalleryModal from './gallery-modal';
import { TransitionedImages } from '@/components/general/transitioned-images';
import { useTranslations } from 'next-intl';
import getRandomTime from '@/lib/get-random-time';
import { deterministicShuffle } from '@/lib/deterministic-shuffle';
import { useGalleryModal } from '@/store/use-gallery-modal';

interface Props {
  id: string;
  description: string;
  videoImages: string[];
  mobileImages: string[];
}

const imageProps = {
  priority: true,
};

const PhotoGridMobile: FunctionComponent<Props> = ({
  id,
  videoImages,
  description,
  mobileImages,
}) => {
  const totalImages = useMemo(
    () => deterministicShuffle([...mobileImages, ...videoImages], id),
    [id, mobileImages, videoImages]
  );

  const t = useTranslations('General');
  const openAt = useGalleryModal(s => s.openAt);

  const handleImageClick = useCallback(
    (image: string) => {
      const index = totalImages.indexOf(image);
      openAt(`${id}-modal`, index >= 0 ? index : 0);
    },
    [totalImages, id, openAt]
  );

  let videoImageIndex = 0;
  let mobileImageIndex = 0;

  return (
    <div>
      <div className="standard-padding mt-5 flex h-full gap-2 lg:hidden">
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-mobile`}
            images={mobileImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            className="aspect-3/4 w-full"
            initialIndex={mobileImageIndex++}
          />
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-square`}
            images={videoImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            className="aspect-square w-full"
            initialIndex={videoImageIndex++}
          />
        </div>
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-mobile`}
            images={mobileImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            className="size-full"
            initialIndex={mobileImageIndex++}
          />
        </div>
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-mobile`}
            images={mobileImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            className="size-full"
            initialIndex={mobileImageIndex++}
          />
          <TransitionedImages
            onClick={handleImageClick}
            id={`${id}-video`}
            images={videoImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            className="aspect-video w-full shrink-0"
            initialIndex={videoImageIndex++}
          />
        </div>
      </div>
      <div className="standard-padding mt-4 flex flex-col justify-center lg:hidden">
        <div
          className="paragraph text-[#1e1e1e]"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        <GalleryModal id={id} images={totalImages}>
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

export default PhotoGridMobile;
