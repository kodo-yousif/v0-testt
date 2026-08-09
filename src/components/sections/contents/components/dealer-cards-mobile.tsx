'use client';

import { useEffect, useState } from 'react';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import ActiveSlider from '@/components/progress-bar/active-slider';
import {
  publishCarouselApi,
  unpublishCarouselApi,
} from '@/lib/carousel-registry';
import DealerCard from './dealer-card';
import { DealerCardItem } from '../dealer-cards';

/** One card per snap, dots only — the design has no arrows on this section. */
export default function DealerCardsMobile({
  id,
  items,
}: {
  id: string;
  items: DealerCardItem[];
}) {
  const [api, setApi] = useState<CarouselApi | null>(null);

  const sliderId = `${id}-slider`;

  // ActiveSlider (the dots) reads the embla api out of the registry by id.
  useEffect(() => {
    if (!api) return;

    publishCarouselApi(sliderId, api);
    return () => unpublishCarouselApi(sliderId);
  }, [api, sliderId]);

  return (
    <div className="mt-8 md:hidden">
      {/* The track has to clip horizontally, which would shear the card shadow
          at the gutters. So bleed the carousel past the section's
          `standard-padding` and re-apply that gutter inside each slide: the
          shadow now falls in the slide's own padding, and only the screen edge
          clips. overflow-x-clip (not hidden) keeps the y axis visible for the
          shadow below the card. */}
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: 'center' }}
        className="-mx-6 [&>div]:overflow-x-clip [&>div]:overflow-y-visible"
      >
        <CarouselContent className="items-stretch">
          {items.map((item, index) => (
            <CarouselItem key={index} className="basis-full px-6">
              <DealerCard data={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <ActiveSlider
        id={sliderId}
        nextButton={false}
        prevButton={false}
        className="mt-8! mb-0! gap-3!"
      />
    </div>
  );
}
