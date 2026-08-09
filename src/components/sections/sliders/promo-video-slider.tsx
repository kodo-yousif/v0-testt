'use client';

import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import SectionHeading from '@/components/general/section-heading';
import PromoSlideMedia from './components/promo-slide-media';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';

export type PromoVideoItem = {
  modelWordmark: string;
  posterImage: string;
  mobilePosterImage?: string;
  videoUrl?: string;
  caption: string;
  heading: string;
  description: string;
};

export type PromoVideoSliderProps = SectionBaseProps & {
  title: string;
  items: PromoVideoItem[];
};

// Keeps the carousel's active-slide box and the content block below it
// aligned to the exact same left/right edges.
const SLIDE_WIDTH_CLASS = 'md:w-[68vw] lg:w-[58vw]';

function getYoutubeVideoId(url: string) {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/
  );
  return match?.[1] ?? null;
}

export default function PromoVideoSlider({
  id,
  title,
  items,
}: PromoVideoSliderProps) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);

  const onSelect = useCallback((emblaApi: CarouselApi) => {
    if (!emblaApi) return;
    setCurrent(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on('select', onSelect);
    api.on('reInit', onSelect);
    return () => {
      api.off('select', onSelect);
    };
  }, [api, onSelect]);

  const active = items[current];

  // The slides come from the CMS with nothing static behind them, so an empty feed is a real
  // state — and this section degrades badly into it: a heading, an empty frame, and the
  // prev/next arrows floating over nothing. Better to leave the page without the section.
  // Placed after the hooks above so the hook order stays fixed across renders.
  if (!items.length) return null;

  return (
    <section id={id}>
      <SectionHeading title={title} classNames="container" />

      <div className="relative w-full overflow-x-clip">
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: 'center', containScroll: false }}
        >
          <CarouselContent>
            {items.map((item, idx) => {
              const isActive = idx === current;
              const videoId = item.videoUrl
                ? getYoutubeVideoId(item.videoUrl)
                : null;

              return (
                <CarouselItem
                  key={idx}
                  onClick={() => !isActive && api?.scrollTo(idx)}
                  className={cn(
                    'basis-full px-6 md:basis-auto md:px-0',
                    SLIDE_WIDTH_CLASS,
                    { 'cursor-pointer': !isActive }
                  )}
                >
                  <div
                    className={cn(
                      'relative aspect-video w-full overflow-hidden transition-transform duration-300',
                      { 'md:scale-[0.88]': !isActive }
                    )}
                  >
                    <PromoSlideMedia
                      isActive={isActive}
                      modelWordmark={item.modelWordmark}
                      caption={item.caption}
                      posterImage={item.posterImage}
                      mobilePosterImage={item.mobilePosterImage}
                      videoId={videoId}
                    />
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>

        {/* Fixed overlay: stays put while slides animate underneath it. */}
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center gap-2 md:bottom-8">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => api?.scrollPrev()}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center border border-black/20 bg-white/90 text-black transition hover:bg-white"
          >
            <ArrowLeft className="size-4" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {items.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                aria-label={`Slide ${dotIdx + 1}`}
                onClick={() => api?.scrollTo(dotIdx)}
                className={cn(
                  'size-2.5 shrink-0 cursor-pointer rounded-full transition',
                  dotIdx === current ? 'bg-primary' : 'bg-white/30'
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next"
            onClick={() => api?.scrollNext()}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center bg-primary text-white transition hover:opacity-90"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      {active && (
        <div
          className={cn(
            'mx-auto mt-8 px-6 md:mt-10 md:px-0',
            SLIDE_WIDTH_CLASS
          )}
        >
          <span
            className="block text-3xl font-bold tracking-wide uppercase md:text-4xl"
            dangerouslySetInnerHTML={{ __html: active.modelWordmark }}
          />
          <h3
            className="mt-2 text-xl font-bold uppercase md:text-2xl"
            dangerouslySetInnerHTML={{ __html: active.heading }}
          />
          <div
            className="paragraph mt-3 max-w-2xl"
            dangerouslySetInnerHTML={{ __html: active.description }}
          />
        </div>
      )}
    </section>
  );
}
