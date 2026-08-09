'use client';

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import ActiveSlider from '@/components/progress-bar/active-slider';
import { useIntersectionObserver } from '@uidotdev/usehooks';
import { EmblaOptionsType } from 'embla-carousel';
import AutoScroll from 'embla-carousel-auto-scroll';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MD_BREAKPOINT } from '@/lib/configs';
import {
  publishCarouselApi,
  unpublishCarouselApi,
} from '@/lib/carousel-registry';
import ModelSpecCard from './model-spec-card';
import { ModelSpecItem } from '../model-spec-cards';

// Desktop rides free while the auto-scroll plugin drives it; mobile snaps one
// centered card at a time so the arrows/dots below stay in sync.
const DESKTOP_OPTIONS: EmblaOptionsType = {
  loop: true,
  dragFree: true,
  align: 'start',
};

const MOBILE_OPTIONS: EmblaOptionsType = {
  loop: true,
  align: 'center',
};

/** Desktop slide footprint: the CarouselItem's `md:w-[404px]` (360px card + gap). */
const DESKTOP_SLIDE_WIDTH = 404;

export default function ModelSpecCardsContainer({
  id,
  items,
}: {
  id: string;
  items: ModelSpecItem[];
}) {
  const isMobile = useIsMobile(MD_BREAKPOINT);

  const [ref, entry] = useIntersectionObserver({
    threshold: 0,
    root: null,
    rootMargin: '0px',
  });

  const [api, setApi] = useState<CarouselApi | null>(null);
  const [isMouseEnter, setIsMouseEnter] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);

  const plugin = useRef([
    AutoScroll({ speed: 1, startDelay: 0, playOnInit: false }),
  ]);

  const sliderId = `${id}-slider`;

  // ActiveSlider (mobile arrows + dots) reads the embla api out of the registry by id.
  useEffect(() => {
    if (!api) return;

    publishCarouselApi(sliderId, api);
    return () => unpublishCarouselApi(sliderId);
  }, [api, sliderId]);

  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth);

    update();
    window.addEventListener('resize', update);

    return () => window.removeEventListener('resize', update);
  }, []);

  // Embla can only loop while the track is wider than the viewport, so a short
  // lineup on a wide screen would freeze mid-strip and leave the rest blank.
  // Repeating the cards keeps the track over-wide at any screen size.
  const slides = useMemo(() => {
    if (isMobile || !viewportWidth) return items;

    const trackWidth = items.length * DESKTOP_SLIDE_WIDTH;
    const copies = Math.max(1, Math.ceil((viewportWidth * 1.6) / trackWidth));

    return Array.from({ length: copies }, () => items).flat();
  }, [isMobile, items, viewportWidth]);

  // Auto-scroll runs on desktop only, while the strip is on screen and not hovered.
  useEffect(() => {
    const autoScroll = plugin.current?.[0];
    if (!autoScroll) return;

    try {
      if (!isMobile && !isMouseEnter && entry?.isIntersecting)
        autoScroll.play();
      else autoScroll.stop();
    } catch (error) {
      console.error(error);
    }
  }, [entry, isMobile, isMouseEnter]);

  return (
    <>
      <Carousel
        ref={ref}
        setApi={setApi}
        plugins={plugin.current}
        opts={isMobile ? MOBILE_OPTIONS : DESKTOP_OPTIONS}
        className="w-full [&>div]:overflow-visible"
        onMouseEnter={() => setIsMouseEnter(true)}
        onMouseLeave={() => setIsMouseEnter(false)}
      >
        <CarouselContent className="items-stretch">
          {slides.map((item, index) => (
            <CarouselItem
              key={index}
              className="basis-full px-5 md:w-101 md:basis-auto md:px-[22px]"
            >
              <ModelSpecCard data={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <ActiveSlider
        id={sliderId}
        disableEdges={false}
        className="mt-10! mb-0! gap-4! md:hidden"
      />
    </>
  );
}
