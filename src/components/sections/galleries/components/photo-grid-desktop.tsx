'use client';

import ToyotaButton from '@/components/general/toyota-button';
import { FunctionComponent, useCallback, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { TransitionedImages } from '@/components/general/transitioned-images';
import GalleryModal from './gallery-modal';
import getRandomTime from '@/lib/get-random-time';
import { deterministicShuffle } from '@/lib/deterministic-shuffle';
import { useGalleryModal } from '@/store/use-gallery-modal';

interface Props {
  id: string;
  description1: string;
  description2: string;
  videoImages: string[];
  mobileImages: string[];
}

const imageProps = {
  priority: true,
};

const PhotoGridDesktop: FunctionComponent<Props> = ({
  id,
  videoImages,
  mobileImages,
  description1,
  description2,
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
    <div className="mt-10 hidden flex-col gap-3 px-4 lg:flex [&_.image-tile]:transition [&_.image-tile]:duration-300 [&_.image-tile]:hover:scale-102">
      <div className="flex gap-3">
        <div className="flex w-[60%] shrink-0 items-end justify-end gap-3">
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            id={`${id}-mobile`}
            images={mobileImages}
            imageProps={imageProps}
            interval={getRandomTime(6, 30)}
            initialIndex={mobileImageIndex++}
            className="aspect-179/263 w-[15%]"
          />
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            imageProps={imageProps}
            id={`${id}-mobile`}
            interval={getRandomTime(6, 30)}
            initialIndex={mobileImageIndex++}
            images={mobileImages}
            className="aspect-179/263 w-[15%]"
          />
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            imageProps={imageProps}
            id={`${id}-mobile`}
            interval={getRandomTime(6, 30)}
            initialIndex={mobileImageIndex++}
            images={mobileImages}
            className="aspect-179/263 w-[15%]"
          />
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            imageProps={imageProps}
            id={`${id}-video`}
            interval={getRandomTime(6, 30)}
            initialIndex={videoImageIndex++}
            images={videoImages}
            className="aspect-364/174 w-[30%]"
          />
        </div>
        <div className="flex w-full items-end px-[2vw] pb-[4.5vw]">
          <div
            className="paragraph max-w-150 font-light! *:text-[16px]!"
            dangerouslySetInnerHTML={{ __html: description1 }}
          />
        </div>
      </div>
      <div className="flex items-start gap-3">
        <div className="flex w-[35%] flex-col gap-3">
          <div className="flex gap-3">
            <TransitionedImages
              hoverEffect
              onClick={handleImageClick}
              imageProps={imageProps}
              id={`${id}-square`}
              interval={getRandomTime(6, 30)}
              initialIndex={videoImageIndex++}
              images={videoImages}
              className="aspect-380/319 w-[60%]"
            />
            <TransitionedImages
              hoverEffect
              onClick={handleImageClick}
              imageProps={imageProps}
              id={`${id}-mobile`}
              interval={getRandomTime(6, 30)}
              initialIndex={mobileImageIndex++}
              images={mobileImages}
              className="aspect-225/319 w-[40%]"
            />
          </div>
          <div className="flex justify-end pe-[2.5vw] pt-[3vw]">
            <div
              className="paragraph max-w-150 font-light! *:text-[16px]!"
              dangerouslySetInnerHTML={{ __html: description2 }}
            />
          </div>
        </div>
        <div className="flex w-[52%] flex-col gap-3">
          <div className="flex gap-3">
            <TransitionedImages
              hoverEffect
              onClick={handleImageClick}
              imageProps={imageProps}
              id={`${id}-video`}
              interval={getRandomTime(6, 30)}
              initialIndex={videoImageIndex++}
              images={videoImages}
              className="aspect-363/175 w-[35%]"
            />
            <TransitionedImages
              hoverEffect
              onClick={handleImageClick}
              imageProps={imageProps}
              id={`${id}-video`}
              interval={getRandomTime(6, 30)}
              initialIndex={videoImageIndex++}
              images={videoImages}
              className="aspect-363/175 w-[35%]"
            />
            <div className="relative w-[30%]">
              <TransitionedImages
                hoverEffect
                onClick={handleImageClick}
                imageProps={imageProps}
                id={`${id}-square`}
                interval={getRandomTime(6, 30)}
                initialIndex={videoImageIndex++}
                images={videoImages}
                className="absolute bottom-0 aspect-300/209 w-full"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex w-[35%] flex-col gap-3">
              <div className="flex gap-3">
                <TransitionedImages
                  hoverEffect
                  onClick={handleImageClick}
                  imageProps={imageProps}
                  id={`${id}-mobile`}
                  interval={getRandomTime(6, 30)}
                  initialIndex={mobileImageIndex++}
                  images={mobileImages}
                  className="aspect-179/262 w-[50%]"
                />
                <TransitionedImages
                  hoverEffect
                  onClick={handleImageClick}
                  imageProps={imageProps}
                  id={`${id}-mobile`}
                  interval={getRandomTime(6, 30)}
                  initialIndex={mobileImageIndex++}
                  images={mobileImages}
                  className="aspect-179/262 w-[50%]"
                />
              </div>
              <TransitionedImages
                hoverEffect
                onClick={handleImageClick}
                imageProps={imageProps}
                id={`${id}-video`}
                interval={getRandomTime(6, 30)}
                initialIndex={videoImageIndex++}
                images={videoImages}
                className="aspect-363/161 w-[98%]"
              />
            </div>
            <div className="w-[65%]">
              <div className="flex items-start gap-3">
                <TransitionedImages
                  hoverEffect
                  onClick={handleImageClick}
                  imageProps={imageProps}
                  id={`${id}-square`}
                  interval={getRandomTime(6, 30)}
                  initialIndex={videoImageIndex++}
                  images={videoImages}
                  className="aspect-214/254 flex-1 shrink-0"
                />
                <TransitionedImages
                  hoverEffect
                  onClick={handleImageClick}
                  imageProps={imageProps}
                  id={`${id}-mobile`}
                  interval={getRandomTime(6, 30)}
                  initialIndex={mobileImageIndex++}
                  images={mobileImages}
                  className="aspect-216/330 flex-1 shrink-0"
                />
                <TransitionedImages
                  hoverEffect
                  onClick={handleImageClick}
                  imageProps={imageProps}
                  id={`${id}-square`}
                  interval={getRandomTime(6, 30)}
                  initialIndex={videoImageIndex++}
                  images={videoImages}
                  className="aspect-216/258 flex-1 shrink-0"
                />
              </div>
              <div className="flex justify-end pt-[2vw]">
                <GalleryModal id={id} images={totalImages}>
                  <ToyotaButton
                    variant="outline"
                    text={t('view gallery')}
                    className="translate-x-[1.5vw] text-[16px]!"
                  />
                </GalleryModal>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[13%]">
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            imageProps={imageProps}
            id={`${id}-mobile`}
            interval={getRandomTime(6, 30)}
            initialIndex={mobileImageIndex++}
            images={mobileImages}
            className="aspect-207/379 w-full translate-y-[-2vw]"
          />
        </div>
      </div>
    </div>
  );
};

export default PhotoGridDesktop;
