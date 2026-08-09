'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';
import { useIntersectionObserver } from '@uidotdev/usehooks';
import { CarouselApi } from '@/components/ui/carousel';
import { getCarouselApi } from '@/lib/carousel-registry';

export type StoryBarProps = {
  id: string;
  duration: number; // ms
  className?: string;
  /**
   * Freeze the countdown — and with it the slide advance it drives — while the
   * bar is scrolled out of view. Opt-in: callers that always render in view
   * (modals) gain nothing, and it changes when slides advance.
   */
  pauseWhenHidden?: boolean;
};

export default function StoryBar({
  id,
  className,
  duration,
  pauseWhenHidden = false,
}: StoryBarProps) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [totalNodes, setTotalNodes] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [animateIndex, setAnimateIndex] = useState<number | null>(null);

  const startedRef = useRef(false);
  const delayTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // The bar sits at the bottom of its banner, so it leaves the viewport just as
  // the section does — close enough to stand in for the section's visibility.
  const [visibilityRef, entry] = useIntersectionObserver({
    threshold: 0,
    root: null,
    rootMargin: '0px',
  });

  const isVisible = !pauseWhenHidden || !!entry?.isIntersecting;

  useEffect(() => {
    if (!id) return;

    const timer = setTimeout(() => {
      const carouselApi = getCarouselApi(id);
      if (!carouselApi) return;

      setApi(carouselApi);
      setTotalNodes(carouselApi.slideNodes().length);

      const updateIndex = () => {
        setActiveIndex(carouselApi.selectedScrollSnap());
        setAnimateIndex(null); // reset animation on manual change
        startedRef.current = false;
      };

      carouselApi.on('select', updateIndex);
      updateIndex();

      return () => carouselApi.off('select', updateIndex);
    }, 150);

    return () => clearTimeout(timer);
  }, [id]);

  /* ----------------------------------------
   * Start animation after 2s delay
   * ---------------------------------------- */
  useEffect(() => {
    if (!api) return;

    // Out of view: drop the running transition so nothing animates or advances.
    // The countdown restarts from empty on the current slide when it returns.
    if (!isVisible) {
      setAnimateIndex(null);
      startedRef.current = false;
      return;
    }

    if (startedRef.current) return;

    delayTimeoutRef.current = setTimeout(() => {
      setAnimateIndex(activeIndex);
      startedRef.current = true;
    }, 500);

    return () => {
      if (delayTimeoutRef.current) clearTimeout(delayTimeoutRef.current);
    };
  }, [api, activeIndex, isVisible]);

  /* ----------------------------------------
   * On transition end → go next slide
   * ---------------------------------------- */
  const handleTransitionEnd = (idx: number) => {
    if (idx !== animateIndex) return;
    api?.scrollNext();
  };

  if (!api) return null;

  return (
    <div
      ref={visibilityRef}
      className={cn(
        'flex h-full w-full justify-center gap-1 md:gap-2',
        className
      )}
    >
      {Array.from({ length: totalNodes }).map((_, idx) => {
        const isPast = idx < activeIndex;
        const isActive = idx === animateIndex;

        return (
          <div
            key={idx}
            className="relative h-full flex-1 overflow-hidden rounded-full bg-[#7b7b7b]/70"
          >
            <div
              onTransitionEnd={() => handleTransitionEnd(idx)}
              style={{
                transitionDuration: isActive ? `${duration}ms` : '0ms',
              }}
              className={cn(
                'absolute inset-0 bg-white transition-[width] ease-linear',
                {
                  'w-full': isPast || isActive,
                  'delay-0!': !isActive,
                  'w-0': !isPast && !isActive,
                }
              )}
            />

            <div
              className={cn(
                'absolute inset-0 bg-white opacity-0 transition-all duration-500! ease-linear',
                {
                  'opacity-100': isPast && !isActive,
                }
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
