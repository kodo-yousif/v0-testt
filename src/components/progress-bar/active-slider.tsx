'use client';

import { Button } from '@/components/ui/button';
import { CarouselApi } from '@/components/ui/carousel';
import { getCarouselApi } from '@/lib/carousel-registry';
import { cn } from '@/lib/utils';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

type Props = {
  id: string;
  max?: number;
  className?: string;
  nextButton?: boolean;
  prevButton?: boolean;
  disableEdges?: boolean;
};

export default function ActiveSlider({
  id,
  max,
  className,
  nextButton = true,
  prevButton = true,
  disableEdges = true,
}: Props) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [totalNodes, setTotalNodes] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!id) return;

    const load = () => {
      const carouselApi = getCarouselApi(id);
      if (!carouselApi) return;

      setApi(carouselApi);
      setTotalNodes(carouselApi.slideNodes().length);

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
  }, [id]);

  if (!api) return null;

  const current = activeIndex;

  return (
    <div
      className={cn(
        'my-4 flex w-full items-center justify-center gap-3 md:my-0 md:gap-4',
        className
      )}
    >
      {prevButton && (
        <Button
          size="icon"
          aria-label="Previous slide"
          data-slot="carousel-previous"
          onClick={() =>
            api.canScrollPrev()
              ? api.scrollPrev()
              : api.scrollTo(totalNodes - 1)
          }
          disabled={!api.canScrollPrev() && disableEdges}
          variant={!api.canScrollPrev() && disableEdges ? 'outline' : 'default'}
          className={cn(
            'prev-button flex size-8.75 rounded-none border border-black bg-transparent! text-black transition-all! duration-300',
            {
              'is-first': !api.canScrollPrev(),
              'border-black/75 opacity-75!':
                !api.canScrollPrev() && disableEdges,
            }
          )}
        >
          <ArrowLeft />
        </Button>
      )}
      {Array.from({ length: max || totalNodes }).map((_, index) => (
        <div
          key={index}
          data-active={max ? current % max === index : index === current}
          className="size-2.5 rounded-full bg-[#8c8c8c] transition duration-300 data-[active='true']:bg-primary md:size-2.5"
        />
      ))}

      {nextButton && (
        <Button
          size="icon"
          aria-label="Next slide"
          data-slot="carousel-next"
          onClick={() =>
            api.canScrollNext() ? api.scrollNext() : api.scrollTo(0)
          }
          disabled={!api.canScrollNext() && disableEdges}
          variant={!api.canScrollNext() && disableEdges ? 'outline' : 'default'}
          className={cn(
            'next-button flex size-8.75 rounded-none transition-all! duration-300! disabled:opacity-100!',
            {
              'is-last': !api.canScrollNext(),
              'opacity-75': !api.canScrollNext() && disableEdges,
            }
          )}
        >
          <ArrowRight />
        </Button>
      )}
    </div>
  );
}
