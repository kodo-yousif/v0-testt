'use client';

import { ReactElement, useEffect, useState } from 'react';
import GeneralDialog from '../general/general-dialog';
import BannerCarousel from '../general/banner-carousel';
import NewsModalSlideImage from './components/news-modal-image-slide';
import { EmblaOptionsType } from 'embla-carousel';
import { AlertDialogCancel } from '../ui/alert-dialog';
import { XIcon } from 'lucide-react';
import { CarouselApi } from '@/components/ui/carousel';
import { getCarouselApi } from '@/lib/carousel-registry';
import { cn } from '@/lib/utils';
import StoryBar from '../progress-bar/story-bar';

type NewsModalProps = {
  id: string;
  className?: string;
  onClose?: () => void;
  defaultActive?: number;
  children?: ReactElement;
  items: {
    title: string;
    description: string;
    image?: string;
    mobileImage?: string;
  }[];
};

const SLIDE_DURATION = 15000;

const OPTIONS: EmblaOptionsType = {
  loop: true,
  duration: 50,
  align: 'center',
  containScroll: false,
};

export default function InfoListModal({
  id,
  items,
  children,
  onClose,
  className,
  defaultActive,
}: NewsModalProps) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(defaultActive);

  // A single-article list has nothing to page through — drop the story bar and
  // the tap zones so it reads as one story instead of a stalled slideshow.
  const isSingle = items.length < 2;

  // The carousel only reports the index once it has mounted (the dialog content
  // is unmounted while closed), so mirror the requested slide right away —
  // otherwise the first open shows the image with no text for half a second.
  useEffect(() => {
    if (defaultActive === undefined) return;
    setActiveIndex(defaultActive);
  }, [defaultActive]);

  useEffect(() => {
    if (!id) return;

    const load = () => {
      // Empty until the dialog opens — the carousel lives in the dialog content,
      // which is unmounted while closed.
      const carouselApi = getCarouselApi(id);

      if (!carouselApi) return;

      setApi(carouselApi);

      const updateIndex = () => {
        setActiveIndex(carouselApi.selectedScrollSnap());
      };

      carouselApi.on('select', updateIndex);
      updateIndex();

      return () => {
        carouselApi.off('select', updateIndex);
      };
    };

    const timer = setTimeout(load, 500);
    return () => clearTimeout(timer);
  }, [id, defaultActive]);

  const infoModalId = `${id}-info-modal`;

  useEffect(() => {
    if (defaultActive === undefined) return;

    api?.scrollTo(defaultActive || 0);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    if (window[infoModalId]) window[infoModalId](true);
  }, [api, defaultActive, id, infoModalId]);

  return (
    <GeneralDialog
      id={infoModalId}
      onClose={onClose}
      trigger={children}
      closeOnOutsideClick
      className={cn(
        'flex max-h-[90vh]! w-[90vw]! max-w-[90vw] flex-col gap-4 overflow-hidden sm:w-[650px]! md:w-175! lg:w-200! xl:w-225!',
        className
      )}
    >
      <>
        <AlertDialogCancel className="close-icon absolute top-3 right-2 z-10 size-6 w-fit rounded-full border-3 border-white bg-transparent p-0! text-white md:size-8">
          <XIcon className="size-full" />
        </AlertDialogCancel>
        <div className="pointer-events-none relative aspect-video w-full shrink-0 overflow-hidden">
          <BannerCarousel
            fade
            id={id}
            items={items}
            opts={OPTIONS}
            autoplay={false}
            Render={NewsModalSlideImage}
          />
          {!isSingle && (
            <>
              <button
                onClick={() => api?.scrollPrev()}
                className="pointer-events-auto absolute top-0 left-0 h-full w-1/2 cursor-pointer"
              />

              <button
                onClick={() => api?.scrollNext()}
                className="pointer-events-auto absolute top-0 right-0 h-full w-1/2 cursor-pointer"
              />
            </>
          )}
        </div>
        {!isSingle && (
          <div className="my-0.5 flex w-full justify-center md:mt-2">
            <div className="h-0.5 w-full max-w-[80%] md:max-w-125">
              <StoryBar duration={SLIDE_DURATION} id={id} />
            </div>
          </div>
        )}

        <div className="mt-1 grid max-h-[350px] overflow-auto">
          {items.map((info, index) => (
            <div
              key={index}
              className={cn(
                'col-start-1 row-start-1 transition-opacity duration-500', // Stack on same cell
                index === activeIndex
                  ? 'z-10 opacity-100'
                  : 'pointer-events-none z-0 opacity-0'
              )}
            >
              <h2
                dangerouslySetInnerHTML={{ __html: info.title }}
                className="shrink-0 text-2xl font-light text-white md:text-[30px]"
              />

              <div
                dangerouslySetInnerHTML={{ __html: info.description }}
                className="mt-5 min-h-0 flex-1 overflow-auto font-light text-white md:text-[19px]!"
              />
            </div>
          ))}
        </div>
      </>
    </GeneralDialog>
  );
}
