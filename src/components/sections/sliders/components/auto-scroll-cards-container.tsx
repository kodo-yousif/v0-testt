'use client';

import { Carousel, CarouselContent } from '@/components/ui/carousel';
import { EmblaOptionsType } from 'embla-carousel';
import AutoScroll from 'embla-carousel-auto-scroll';
import { useIntersectionObserver } from '@uidotdev/usehooks';
import { useIsMobile } from '@/hooks/use-mobile';
import { LG_BREAKPOINT } from '@/lib/configs';
import { useEffect, useRef, useState } from 'react';
import InitiativeCard from './initiative-card';
import { InitiativeItem } from '../auto-scroll-cards';

const OPTIONS: EmblaOptionsType = {
  loop: true,
  dragFree: true,
  align: 'start',
};

export default function AutoScrollCardsContainer({
  items,
  id,
}: {
  items: InitiativeItem[];
  id?: string;
}) {
  const isMobile = useIsMobile(LG_BREAKPOINT);

  const [ref, entry] = useIntersectionObserver({
    threshold: 0,
    root: null,
    rootMargin: '0px',
  });

  const plugin = useRef([
    AutoScroll({
      speed: 1,
      startDelay: 0,
      playOnInit: !isMobile && !!entry?.isIntersecting,
    }),
  ]);

  const [isMouseEnter, setIsMouseEnter] = useState(false);

  useEffect(() => {
    if (plugin.current?.[0]) {
      try {
        if (!isMobile && !isMouseEnter && entry?.isIntersecting)
          plugin.current[0].play();
        else plugin.current[0].stop();
      } catch (error) {
        console.error(error);
      }
    }
  }, [entry, isMobile, isMouseEnter]);

  return (
    <Carousel
      ref={ref}
      opts={OPTIONS}
      plugins={plugin.current}
      className="w-full [&>div]:overflow-visible"
      onMouseEnter={() => setIsMouseEnter(true)}
      onMouseLeave={() => setIsMouseEnter(false)}
    >
      <CarouselContent className="items-stretch">
        {items.map((item, index) => (
          <InitiativeCard key={index} id={id} data={item} index={index} />
        ))}
      </CarouselContent>
    </Carousel>
  );
}
