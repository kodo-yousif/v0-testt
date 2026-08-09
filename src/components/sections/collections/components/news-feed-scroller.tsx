'use client';

import {
  Carousel,
  CarouselApi,
  CarouselContent,
} from '@/components/ui/carousel';
import { ReactElement, useEffect, useRef, useState } from 'react';
import { EmblaOptionsType } from 'embla-carousel';
import { useIsMobile } from '@/hooks/use-mobile';
import { LG_BREAKPOINT } from '@/lib/configs';
import AutoScroll from 'embla-carousel-auto-scroll';
import { useIntersectionObserver } from '@uidotdev/usehooks';
import type { NewsItem } from '@/lib/cms/get-news';
import NewsFeedDots from './news-feed-dots';

const OPTIONS: EmblaOptionsType = {
  loop: true,
  duration: 30,
  align: 'start',
  dragFree: true,
};

export default function NewsFeedScroller({
  play,
  items,
  children,
}: {
  play?: boolean;
  items: NewsItem[];
  children: ReactElement[];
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
      playOnInit: !isMobile && entry?.isIntersecting,
    }),
  ]);

  const [api, setApi] = useState<CarouselApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    const updateIndex = () => {
      const selectedIndex =
        (api.selectedScrollSnap() + 1) % api.slideNodes().length;
      setActiveIndex(selectedIndex);

      if (!isMobile) {
        const slides = api.slideNodes();

        slides.forEach((slide, i) => {
          if (i === selectedIndex) slide.setAttribute('data-active', 'true');
          else slide.removeAttribute('data-active');
        });
      }
    };
    api.on('select', updateIndex);
    updateIndex();
  }, [api, isMobile]);

  const [isMouseEnter, setIsMouseEnter] = useState(false);

  useEffect(() => {
    if (plugin.current && plugin.current[0]) {
      try {
        if (!isMobile && !isMouseEnter && play && entry?.isIntersecting)
          plugin.current[0]?.play();
        else plugin.current[0]?.stop();
      } catch (error) {
        console.error(error);
      }
    }
  }, [entry, isMobile, isMouseEnter, play]);

  return (
    <Carousel
      ref={ref}
      opts={OPTIONS}
      setApi={setApi}
      plugins={plugin.current}
      className="w-full [&>div]:overflow-visible"
      onMouseEnter={() => setIsMouseEnter(true)}
      onMouseLeave={() => setIsMouseEnter(false)}
    >
      <CarouselContent>{children}</CarouselContent>
      {!isMobile && (
        <NewsFeedDots numberOfItems={items.length} activeIndex={activeIndex} />
      )}
    </Carousel>
  );
}
