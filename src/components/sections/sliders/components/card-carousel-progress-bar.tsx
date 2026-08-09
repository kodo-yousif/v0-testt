'use client';

import { Button } from '@/components/ui/button';
import { CarouselApi } from '@/components/ui/carousel';
import { getCarouselApi } from '@/lib/carousel-registry';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CardCarouselProgressBar({
  id,
  externalApi = false,
  useExternalAPi = false,
}: {
  id?: string;
  useExternalAPi?: boolean;
  externalApi?: CarouselApi | null | boolean;
}) {
  const [internalApi, setApi] = useState<CarouselApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!id && !useExternalAPi) return;

    const load = () => {
      let carouselApi: CarouselApi | undefined | null;

      if (useExternalAPi) {
        carouselApi = externalApi as CarouselApi | null | undefined;
      } else if (id) {
        carouselApi = getCarouselApi(id);
      }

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

    // Delay only if absolutely needed (UI render timing)
    const timer = setTimeout(load, 150);
    return () => clearTimeout(timer);
  }, [id, useExternalAPi, externalApi]);

  const api = (useExternalAPi ? externalApi : internalApi) as
    CarouselApi | null | false;

  const totalNodes = api ? api.slideNodes().length : 0;

  const current = activeIndex;

  return (
    <div className="standard-padding absolute my-4 flex w-full items-center justify-center gap-3 md:my-0 md:h-0 md:-translate-y-[calc(50%+40px)] md:gap-4">
      {!!api && (
        <>
          <Button
            size="icon"
            title="Previous slide"
            rel="noopener noreferrer"
            aria-label="Previous slide"
            data-slot="carousel-previous"
            disabled={!api.canScrollPrev()}
            onClick={() => api.scrollPrev()}
            variant={api.canScrollPrev() ? 'default' : 'outline'}
            className="hidden size-[38px] rounded-none border border-white bg-transparent! disabled:opacity-100! md:flex"
          >
            <ArrowLeft />
          </Button>

          {Array.from({ length: totalNodes }).map((_, index) => (
            <div
              key={index}
              data-active={index === current}
              className="size-[10px] rounded-full bg-[#8c8c8c] transition duration-300 data-[active='true']:bg-primary md:size-[13px] md:bg-white"
            />
          ))}

          <Button
            size="icon"
            title="Next slide"
            rel="noopener noreferrer"
            data-slot="carousel-next"
            aria-label="Next slide"
            disabled={!api.canScrollNext()}
            onClick={() => api.scrollNext()}
            variant={api.canScrollNext() ? 'default' : 'outline'}
            className="hidden size-[38px] rounded-none disabled:opacity-100! md:flex"
          >
            <ArrowRight />
          </Button>
        </>
      )}
    </div>
  );
}
