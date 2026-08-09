'use client';

import { useCallback } from 'react';
import SectionHeading from '@/components/general/section-heading';
import ToyotaButton from '@/components/general/toyota-button';
import CustomImage from '@/components/general/custom-image';
import { TransitionedImages } from '@/components/general/transitioned-images';
import GalleryModal from '@/components/sections/galleries/components/gallery-modal';
import { useGalleryModal } from '@/store/use-gallery-modal';
import { useIsMobile } from '@/hooks/use-mobile';
import getRandomTime from '@/lib/get-random-time';
import { LG_BREAKPOINT } from '@/lib/configs';
import { SectionBaseProps } from '@/types/section';

export type MosaicGalleryProps = SectionBaseProps & {
  title: string;
  heroBg: string;
  imageOne?: string;
  imageOneAlt?: string;
  imageTwo?: string;
  imageTwoAlt?: string;
  heroHeading: string;
  heroSubtitle: string;
  seeMore: string;
  images: string[];
  mobileImages?: string[];
};

const imageProps = { priority: true };

function HeroCard({
  heroBg,
  imageOne,
  imageOneAlt,
  imageTwo,
  imageTwoAlt,
  heroHeading,
  heroSubtitle,
}: Pick<
  MosaicGalleryProps,
  | 'heroBg'
  | 'imageOne'
  | 'imageOneAlt'
  | 'imageTwo'
  | 'imageTwoAlt'
  | 'heroHeading'
  | 'heroSubtitle'
>) {
  return (
    <div className="relative h-auto w-full">
      <CustomImage src={heroBg} className="absolute inset-0 -z-10 size-full" />
      <div className="standard-padding relative container flex flex-col items-center justify-center py-10 text-center lg:py-12">
        {(imageOne || imageTwo) && (
          <div className="flex items-center gap-16 lg:gap-20">
            {imageOne && (
              <CustomImage
                alt={imageOneAlt}
                className="h-8 w-auto *:h-8 *:w-auto lg:h-12 lg:*:h-12"
                src={imageOne}
              />
            )}
            {imageTwo && (
              <CustomImage
                alt={imageTwoAlt}
                src={imageTwo}
                className="h-6 w-auto *:h-6 *:w-auto lg:h-8 lg:*:h-8"
              />
            )}
          </div>
        )}

        <h3
          className="mt-6 text-[16px] font-light text-white uppercase [text-shadow:1px_1px_10px_black] text-shadow-fuchsia-600 sm:text-[24px] lg:mt-8 lg:text-[34px] xl:text-[38px]"
          dangerouslySetInnerHTML={{ __html: heroHeading }}
        />
        <div
          className="mt-4 max-w-[80%] text-[12px] font-light text-white/85 [text-shadow:1px_1px_10px_black] sm:text-[14px] lg:mt-6 lg:max-w-[60%] lg:text-[16px]"
          dangerouslySetInnerHTML={{ __html: heroSubtitle }}
        />
      </div>
    </div>
  );
}

function useTileFactory(galleryId: string, images: string[]) {
  const openAt = useGalleryModal(s => s.openAt);

  const handleImageClick = useCallback(
    (image: string) => {
      const index = images.indexOf(image);
      openAt(`${galleryId}-modal`, index >= 0 ? index : 0);
    },
    [images, galleryId, openAt]
  );

  return handleImageClick;
}

function DesktopGallery({
  galleryId,
  images,
}: {
  galleryId: string;
  images: string[];
}) {
  const handleImageClick = useTileFactory(galleryId, images);

  let idx = 0;
  const tile = (aspect: string, width: string, extra = '') => (
    <TransitionedImages
      hoverEffect
      images={images}
      imageProps={imageProps}
      onClick={handleImageClick}
      id={`${galleryId}-${idx}`}
      interval={getRandomTime(6, 30)}
      initialIndex={idx++}
      className={`${aspect} ${width} ${extra}`}
    />
  );

  return (
    <div className="hidden h-[50svh] lg:flex [&_.image-tile]:transition [&_.image-tile]:duration-300 [&_.image-tile]:hover:scale-102">
      <div className="flex w-[16.83%] flex-col">{tile('h-full', 'w-full')}</div>
      <div className="flex w-[52.45%] flex-col">
        <div className="flex h-[50%] shrink-0">
          {tile('h-full', 'w-[40%]')}
          {tile('h-full', 'w-[60%]')}
        </div>
        <div className="flex h-[50%] shrink-0">
          {tile('h-full', 'w-[25.8%]')}
          {tile('h-full', 'w-[39.9%]')}
          {tile('h-full', 'w-[34.3%]')}
        </div>
      </div>
      <div className="flex w-[16.83%] flex-col">{tile('h-full', 'w-full')}</div>
      <div className="flex w-[13.89%] flex-col">
        {tile('h-full', 'w-full')}
        {tile('h-full', 'w-full')}
      </div>
    </div>
  );
}

function MobileGallery({
  galleryId,
  images,
}: {
  galleryId: string;
  images: string[];
}) {
  const handleImageClick = useTileFactory(galleryId, images);

  let idx = 0;
  const tile = (className: string) => (
    <TransitionedImages
      hoverEffect
      images={images}
      imageProps={imageProps}
      onClick={handleImageClick}
      id={`${galleryId}-${idx}`}
      interval={getRandomTime(6, 30)}
      initialIndex={idx++}
      className={className}
    />
  );

  return (
    <div className="w-full overflow-hidden lg:hidden">
      <div className="flex flex-col">
        <div className="flex w-full">
          {tile('h-[20dvh] w-[39.9%]')}
          {tile('h-[20dvh] w-[60.1%]')}
        </div>
        <div className="flex w-full">
          {tile('h-[20dvh] w-[25.6%]')}
          {tile('h-[20dvh] w-[39.9%]')}
          {tile('h-[20dvh] w-[34.5%]')}
        </div>
      </div>
    </div>
  );
}

export default function MosaicGallery({
  id,
  title,
  heroBg,
  imageOne,
  imageOneAlt,
  imageTwo,
  imageTwoAlt,
  heroHeading,
  heroSubtitle,
  seeMore,
  images,
  mobileImages,
}: MosaicGalleryProps) {
  const isMobile = useIsMobile(LG_BREAKPOINT);
  const galleryId = id ?? 'hev-gallery';

  const hasImages = !!images.length || !!mobileImages?.length;

  return (
    <section id={id}>
      <SectionHeading classNames="container" title={title} />

      <div className="mt-2 lg:mt-4">
        <HeroCard
          heroBg={heroBg}
          imageOne={imageOne}
          imageOneAlt={imageOneAlt}
          imageTwo={imageTwo}
          imageTwoAlt={imageTwoAlt}
          heroHeading={heroHeading}
          heroSubtitle={heroSubtitle}
        />
      </div>

      {hasImages && (
        <>
          <DesktopGallery galleryId={galleryId} images={images} />
          <MobileGallery
            galleryId={galleryId}
            images={mobileImages || images}
          />

          <div className="mt-6 flex justify-center lg:mt-8">
            <GalleryModal
              id={galleryId}
              images={isMobile ? mobileImages || images : images}
            >
              <ToyotaButton
                variant="outline"
                text={seeMore}
                className="min-h-11! border-[#0077E5]! text-[14px]! lg:hidden lg:border-[#0077E5]! lg:text-[16px]! [&_.btn-bg]:bg-hev-gradient"
              />
            </GalleryModal>
          </div>
        </>
      )}
    </section>
  );
}
