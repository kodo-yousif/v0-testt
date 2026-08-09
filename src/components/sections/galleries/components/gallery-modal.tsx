'use client';

import { ReactElement, useEffect, useState } from 'react';
import { EmblaOptionsType } from 'embla-carousel';
import { XIcon } from 'lucide-react';
import GeneralDialog from '@/components/general/general-dialog';
import { AlertDialogCancel } from '@/components/ui/alert-dialog';
import BannerCarousel from '@/components/general/banner-carousel';
import { CarouselApi } from '@/components/ui/carousel';
import RenderGalleryModalImage from './render-gallery-modal-image';
import StoryBar from '@/components/progress-bar/story-bar';
import PreloadImages from '@/components/general/preload-images';
import { useGalleryModal } from '@/store/use-gallery-modal';

type Props = {
  id: string;
  images: string[];
  defaultActive?: number;
  children: ReactElement;
};

const OPTIONS: EmblaOptionsType = {
  loop: true,
  duration: 50,
  align: 'center',
  containScroll: false,
};

export default function GalleryModal({
  id,
  images,
  children,
  defaultActive,
}: Props) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setActiveIndex] = useState(defaultActive);

  const modalId = `${id}-modal`;
  const carouselId = `${id}-carousel`;

  const { modalId: activeModalId, slideIndex, reset } = useGalleryModal();

  useEffect(() => {
    if (defaultActive === undefined) return;

    api?.scrollTo(defaultActive || 0);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    if (window[modalId]) window[modalId](true);
  }, [api, defaultActive, modalId]);

  useEffect(() => {
    if (activeModalId !== modalId) return;

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    if (window[modalId]) window[modalId](true);
  }, [activeModalId, modalId]);

  useEffect(() => {
    if (!api || activeModalId !== modalId) return;

    api.scrollTo(slideIndex, true);
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api]);

  return (
    <>
      <PreloadImages images={images} />
      <GeneralDialog
        id={modalId}
        trigger={children}
        className="flex max-h-11/12! w-[90vw]! max-w-11/12! flex-col gap-4 overflow-hidden sm:w-[650px]! lg:w-[75vw]! 2xl:w-auto!"
      >
        <>
          <AlertDialogCancel className="absolute top-6 right-6 z-10 size-6 w-fit rounded-full border-2 border-white bg-transparent p-0! text-white shadow shadow-black/30 md:top-8 md:right-8 md:size-8">
            <XIcon className="size-full" />
          </AlertDialogCancel>

          <div className="relative aspect-video w-full shrink-0 overflow-hidden">
            <BannerCarousel
              items={images}
              opts={OPTIONS}
              id={carouselId}
              autoplay={false}
              externalSetApi={setApi}
              Render={RenderGalleryModalImage}
            />
          </div>
          <div className="my-0.5 flex w-full justify-center md:mt-2">
            <div className="h-0.5 w-full max-w-[80%] md:max-w-125">
              <StoryBar id={carouselId} duration={7000} />
            </div>
          </div>
        </>
      </GeneralDialog>
    </>
  );
}
