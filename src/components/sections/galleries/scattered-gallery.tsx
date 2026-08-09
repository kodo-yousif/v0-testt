'use client';

import SectionHeading from '@/components/general/section-heading';
import ToyotaButton from '@/components/general/toyota-button';
import GalleryModal from './components/gallery-modal';
import { TransitionedImages } from '@/components/general/transitioned-images';
import { useCallback, useRef } from 'react';
import getRandomTime from '@/lib/get-random-time';
import { useTranslations } from 'next-intl';
import { useGalleryModal } from '@/store/use-gallery-modal';
import { SectionBaseProps } from '@/types/section';

const imageProps: {
  priority: boolean;
  fetchPriority: 'auto' | 'high' | 'low';
} = {
  priority: true,
  fetchPriority: 'high',
};

export type ScatteredGalleryProps = SectionBaseProps & {
  title: string;
  description: string;
  videoImages: string[];
  squareImages: string[];
  mobileImages: string[];
  comments: string[];
};

export default function ScatteredGallery({
  id,
  title,
  description,
  videoImages,
  squareImages,
  mobileImages,
  comments,
}: ScatteredGalleryProps) {
  const t = useTranslations('General');
  const galleryId = id ?? 'our-life-gallery';

  const totalImages = useRef([
    ...videoImages,
    ...squareImages,
    ...mobileImages,
  ]);

  const openAt = useGalleryModal(s => s.openAt);

  const handleImageClick = useCallback(
    (image: string) => {
      const index = totalImages.current.indexOf(image);
      openAt(`${galleryId}-modal`, index >= 0 ? index : 0);
    },
    [totalImages, galleryId, openAt]
  );

  if (!totalImages.current.length) return null;

  let videoImageIndex = 0;
  let mobileImageIndex = 0;
  let squareImageIndex = 0;

  const getStyle = (aspect: number) => ({
    style: { width: `${(aspect / 1920) * 100}%` },
  });

  return (
    <section id={id}>
      <SectionHeading title={title} classNames="container standard-padding" />

      <div className="relative mt-10 hidden aspect-1920/1228 w-full overflow-hidden lg:block [&_img]:select-none">
        <div
          {...getStyle(362.72)}
          className="absolute top-[3.23%] left-[-0.66%] aspect-[362.72/223] bg-[#f2f2f2]"
        />
        <div
          {...getStyle(392.33)}
          className="absolute top-[3.2%] right-[-7.75%] aspect-[392.33/284.99] bg-[#f2f2f2]"
        />
        <div
          {...getStyle(392.33)}
          className="absolute right-[-5.8%] bottom-0 aspect-[392.33/297.02] bg-[#f2f2f2]"
        />
        <div
          {...getStyle(392.33)}
          className="absolute top-[30.68%] left-[24.88%] aspect-[392.33/284.99] bg-[#f2f2f2]"
        />
        <div
          {...getStyle(392.33)}
          className="absolute right-[-5.8%] bottom-[38.35%] aspect-[392.33/284.99] bg-[#f2f2f2]"
        />
        <div
          {...getStyle(392.33)}
          className="absolute right-[27.25%] bottom-[10.3%] aspect-[392.33/234.1] bg-[#f2f2f2]"
        />
        <div
          {...getStyle(392.33)}
          className="absolute bottom-[25.75%] left-[-3.7%] aspect-[392.33/284.99] bg-[#f2f2f2]"
        />
        <div
          {...getStyle(392.33)}
          className="absolute top-0 right-[20.6%] aspect-[392.33/284.99] bg-[#f2f2f2]"
        />

        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          images={videoImages}
          {...getStyle(392.33)}
          imageProps={imageProps}
          id={`${galleryId}-video`}
          interval={getRandomTime(6, 30)}
          initialIndex={videoImageIndex++}
          className="absolute top-[11.6%] right-[-2.8%] aspect-[360.87/234.1] shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)]"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          {...getStyle(275.74)}
          images={mobileImages}
          imageProps={imageProps}
          id={`${galleryId}-mobile`}
          interval={getRandomTime(6, 30)}
          initialIndex={mobileImageIndex++}
          className="absolute top-[30.7%] right-[34.62%] z-10 aspect-[275.74/475.6] shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)]"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          {...getStyle(278.52)}
          images={squareImages}
          imageProps={imageProps}
          id={`${galleryId}-square`}
          interval={getRandomTime(6, 30)}
          initialIndex={squareImageIndex++}
          className="absolute top-[0%] right-[35.7%] z-10 aspect-[278.52/262.79] shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)]"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          {...getStyle(278.52)}
          images={mobileImages}
          imageProps={imageProps}
          id={`${galleryId}-mobile`}
          interval={getRandomTime(6, 30)}
          initialIndex={mobileImageIndex++}
          className="absolute top-[-0.45%] right-[19%] z-10 aspect-[275.74/446] shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)]"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          {...getStyle(333.11)}
          images={mobileImages}
          imageProps={imageProps}
          id={`${galleryId}-mobile`}
          interval={getRandomTime(6, 30)}
          initialIndex={mobileImageIndex++}
          className="absolute top-[10.2%] left-[30.7%] z-10 aspect-[333.11/475.6] shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)]"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          {...getStyle(275.74)}
          images={squareImages}
          imageProps={imageProps}
          id={`${galleryId}-square`}
          interval={getRandomTime(6, 30)}
          initialIndex={squareImageIndex++}
          className="absolute bottom-[22.8%] left-[33.3%] z-10 aspect-[275.74/266.49] shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)]"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          {...getStyle(401)}
          images={videoImages}
          imageProps={imageProps}
          id={`${galleryId}-video`}
          interval={getRandomTime(6, 30)}
          initialIndex={videoImageIndex++}
          className="absolute top-[33.2%] left-0 z-10 aspect-401/258 shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)]"
        />
        <TransitionedImages
          hoverEffect
          onClick={handleImageClick}
          {...getStyle(400.66)}
          images={videoImages}
          imageProps={imageProps}
          id={`${galleryId}-video`}
          interval={getRandomTime(6, 30)}
          initialIndex={videoImageIndex++}
          className="absolute bottom-[22.4%] left-[8.2%] z-10 aspect-[400.66/266.49] shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)]"
        />

        {comments[0] && (
          <div
            className="absolute top-[27%] left-[11.5%] z-20 inline-block w-full max-w-[14.25%] bg-linear-to-b from-black/50 to-[#666666]/50 pt-[0.8%] pr-[1%] pb-[1.2%] pl-[1.8%] text-[16px]! font-medium text-white shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)] *:text-[16px]!"
            dangerouslySetInnerHTML={{ __html: comments[0] || '' }}
          />
        )}
        {comments[1] && (
          <div
            className="absolute top-[40.8%] left-[27.6%] z-20 inline-block w-full max-w-[14.25%] bg-linear-to-b from-black/50 to-[#666666]/50 pt-[0.8%] pr-[1%] pb-[1.2%] pl-[1.8%] text-[16px]! font-medium text-white shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)] *:text-[16px]!"
            dangerouslySetInnerHTML={{ __html: comments[1] || '' }}
          />
        )}
        {comments[2] && (
          <div
            className="absolute top-[65.6%] left-[43.75%] z-20 inline-block w-full max-w-[14.25%] bg-linear-to-b from-black/50 to-[#666666]/50 pt-[0.8%] pr-[1%] pb-[1.2%] pl-[1.8%] text-[16px]! font-medium text-white shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)] *:text-[16px]!"
            dangerouslySetInnerHTML={{ __html: comments[2] || '' }}
          />
        )}
        {comments[3] && (
          <div
            className="absolute top-[13.5%] left-[46.4%] z-20 inline-block w-full max-w-[14.25%] bg-linear-to-b from-black/50 to-[#666666]/50 pt-[0.8%] pr-[1%] pb-[1.2%] pl-[1.8%] text-[16px]! font-medium text-white shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)] *:text-[16px]!"
            dangerouslySetInnerHTML={{ __html: comments[3] || '' }}
          />
        )}
        {comments[4] && (
          <div
            className="absolute top-[28%] left-[59%] z-20 inline-block w-full max-w-[21.2%] bg-linear-to-b from-black/50 to-[#666666]/50 pt-[0.8%] pr-[1%] pb-[1.2%] pl-[1.8%] text-[16px]! font-medium text-white shadow-[0.93px_16.66px_26.09px_rgba(38,38,38,0.17)] *:text-[16px]!"
            dangerouslySetInnerHTML={{ __html: comments[4] || '' }}
          />
        )}

        <div className="absolute top-[57.5%] left-[68.5%] z-30 flex w-[23.5%] flex-col gap-5">
          <div
            dangerouslySetInnerHTML={{ __html: description }}
            className="text-[16px]! font-medium text-[#1e1e1e] *:text-[16px]! *:font-medium"
          />
          <GalleryModal id={galleryId} images={totalImages.current}>
            <ToyotaButton variant="outline" className="mt-7 max-w-61.5">
              <span className="toyota-book text-[16px]! *:text-[16px]!">
                {t.raw('See more Photos')}
              </span>
            </ToyotaButton>
          </GalleryModal>
        </div>
      </div>
      <div className="standard-padding mt-5 flex h-full gap-2 lg:hidden">
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            images={mobileImages}
            imageProps={imageProps}
            id={`${galleryId}-mobile`}
            interval={getRandomTime(6, 30)}
            initialIndex={mobileImageIndex++}
            className="aspect-3/4 w-full"
          />
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            imageProps={imageProps}
            images={squareImages}
            id={`${galleryId}-square`}
            interval={getRandomTime(6, 30)}
            initialIndex={squareImageIndex++}
            className="aspect-square w-full"
          />
        </div>
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            images={mobileImages}
            imageProps={imageProps}
            id={`${galleryId}-mobile`}
            interval={getRandomTime(6, 30)}
            initialIndex={mobileImageIndex++}
            className="size-full"
          />
        </div>
        <div className="flex flex-1 shrink-0 flex-col gap-2">
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            images={mobileImages}
            imageProps={imageProps}
            id={`${galleryId}-mobile`}
            interval={getRandomTime(6, 30)}
            initialIndex={mobileImageIndex++}
            className="size-full"
          />
          <TransitionedImages
            hoverEffect
            onClick={handleImageClick}
            imageProps={imageProps}
            images={videoImages}
            id={`${galleryId}-video`}
            interval={getRandomTime(6, 30)}
            initialIndex={videoImageIndex++}
            className="aspect-video w-full shrink-0"
          />
        </div>
      </div>
      <div className="standard-padding mt-4 flex flex-col justify-center lg:hidden">
        <div
          className="paragraph text-[#1e1e1e]"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        <GalleryModal id={galleryId} images={totalImages.current}>
          <ToyotaButton
            variant="outline"
            className="mx-auto mt-7"
            text={t.raw('See more Photos')}
          />
        </GalleryModal>
      </div>
    </section>
  );
}
