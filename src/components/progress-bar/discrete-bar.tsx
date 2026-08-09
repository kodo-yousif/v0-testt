'use client';

import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { CarouselApi } from '@/components/ui/carousel';
import { getCarouselApi } from '@/lib/carousel-registry';

export type StoryBarProps = {
  id: string;
  className?: string;
};

export default function DiscreteBar({ id, className }: StoryBarProps) {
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

    const timer = setTimeout(load, 150);
    return () => clearTimeout(timer);
  }, [id]);

  if (!api) return null;

  return (
    <div
      className={cn(
        'flex h-full w-full justify-center gap-1 md:gap-2',
        className
      )}
    >
      {Array.from({ length: totalNodes }).map((_, idx) => {
        const isPast = idx <= activeIndex;

        return (
          <div
            key={idx}
            className="relative h-full flex-1 overflow-hidden rounded-full bg-[#7b7b7b]/70"
          >
            <div
              className={cn(
                'absolute inset-0 bg-white opacity-0 transition-[width] duration-500 ease-linear',
                {
                  'opacity-100': isPast,
                }
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
