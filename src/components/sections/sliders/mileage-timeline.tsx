'use client';

import { useEffect, useRef, useState } from 'react';
import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';

type MileageInterval = {
  /** Figure on the track and the card's large numeral, e.g. "50". */
  value: string;
  /** Unit right after the value — smaller on the card, e.g. "K". */
  unit: string;
  heading: string;
  description: string;
  services: string[];
};

export type MileageTimelineProps = SectionBaseProps & {
  title: string;
  description: string;
  /** Caption under every track figure, e.g. "км". */
  kmSuffix: string;
  intervals: MileageInterval[];
};

export default function MileageTimeline({
  id,
  title,
  description,
  kmSuffix,
  intervals,
}: MileageTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(
    Math.floor(intervals.length / 2)
  );
  const scrollerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasScrolledOnce = useRef(false);

  /*
   * The track is wider than the viewport on mobile (and can overflow a narrow
   * desktop too), so the selected interval is kept centred in view. Scrolling
   * the scroller itself — not scrollIntoView — keeps the page from jumping.
   */
  useEffect(() => {
    const scroller = scrollerRef.current;
    const item = itemRefs.current[activeIndex];
    if (!scroller || !item) return;

    scroller.scrollTo({
      left: Math.max(
        0,
        item.offsetLeft - (scroller.clientWidth - item.offsetWidth) / 2
      ),
      behavior: hasScrolledOnce.current ? 'smooth' : 'auto',
    });
    hasScrolledOnce.current = true;
  }, [activeIndex]);

  const activeInterval = intervals[activeIndex];
  const progress =
    intervals.length > 1 ? activeIndex / (intervals.length - 1) : 0;

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />

      {/*
       * Mileage track — horizontally scrollable, auto-centred on the selection.
       * The rail runs the full width *under* the markers (not through them) and
       * fills red up to the selected dot's centre.
       */}
      {/* -mx-6 cancels standard-padding so the scrolling rail bleeds to the screen edges */}
      <div
        ref={scrollerRef}
        className="no-scrollbar -mx-6 mt-8 md:mx-0 md:mt-12"
      >
        <div className="relative flex w-full min-w-max justify-between [--item-w:116px] md:[--item-w:64px]">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-8.75 h-0.5 bg-black/15"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute top-8.75 left-0 h-0.75 bg-primary transition-[width] duration-300"
            style={{
              width: `calc(var(--item-w) / 2 + (100% - var(--item-w)) * ${progress})`,
            }}
          />

          {intervals.map((interval, i) => {
            const isActive = i === activeIndex;

            return (
              <button
                key={`${interval.value}${interval.unit}`}
                type="button"
                ref={el => {
                  itemRefs.current[i] = el;
                }}
                onClick={() => setActiveIndex(i)}
                aria-pressed={isActive}
                className="group relative flex w-(--item-w) shrink-0 cursor-pointer flex-col items-center"
              >
                <span className="relative mb-2.5 flex size-5 items-center justify-center rounded-full border-4 border-black/20">
                  <span
                    className={cn(
                      'absolute size-0 rounded-full bg-primary transition-all duration-500 ease-in-out',
                      isActive && 'size-5'
                    )}
                  />
                </span>
                {/* Pinned onto the rail (top-8.75, 3px tall) rather than below it */}
                {isActive && (
                  <span className="absolute top-8.25 size-1.5 rounded-full bg-primary" />
                )}
                <span aria-hidden className="h-4" />
                {/*
                 * No `toyota-book` here: that family only ships 400/500 faces and
                 * `font-synthesis: none` is global, so a 600 request would silently
                 * render at 500. The default toyotaType family has a real Semibold.
                 */}
                <span
                  className={cn(
                    'text-[25px] leading-none font-semibold transition-colors',
                    isActive ? 'text-primary' : 'text-[#9b9b9b]'
                  )}
                >
                  {/* On the selected interval the figure stays black, only the unit turns red */}
                  <span
                    className={cn(isActive && 'text-foreground')}
                    dangerouslySetInnerHTML={{ __html: interval.value }}
                  />
                  <span dangerouslySetInnerHTML={{ __html: interval.unit }} />
                </span>
                <span
                  className={cn(
                    'mt-0.5 text-[11px] leading-none font-light uppercase transition-colors',
                    isActive ? 'text-primary' : 'text-[#b0b0b0]'
                  )}
                  dangerouslySetInnerHTML={{ __html: kmSuffix }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected interval */}
      <div
        aria-live="polite"
        className="mt-8 flex bg-white shadow-[0px_11.1px_22.21px_0px_rgba(13,16,45,0.1),0px_23.13px_46.27px_-11.1px_rgba(13,16,45,0.1)] md:mt-10"
      >
        <span aria-hidden className="w-2 shrink-0 bg-primary" />
        <div className="grid flex-1 grid-cols-[auto_1fr] gap-x-3 px-3 py-5 md:gap-x-5 md:px-0 md:py-8 md:pr-8">
          <p className="row-span-2 flex items-center justify-center text-[36px] leading-none font-light md:row-span-3 md:w-44 md:text-[64px]">
            <span dangerouslySetInnerHTML={{ __html: activeInterval.value }} />
            <span
              className="text-[18px] md:text-[32px]"
              dangerouslySetInnerHTML={{ __html: activeInterval.unit }}
            />
          </p>

          {/* Dropping `toyota-book` puts this on toyotaType, whose Light/Semibold
              faces both exist — so the nested figure can actually render bolder. */}
          <h3
            className="self-end text-[18px] leading-tight font-light md:text-[36px]"
            dangerouslySetInnerHTML={{ __html: activeInterval.heading }}
          />

          <div
            className="mt-2 text-[12px] leading-snug font-light text-[#6b6b6b] md:mt-3 md:text-[16px]"
            dangerouslySetInnerHTML={{ __html: activeInterval.description }}
          />

          <div className="col-span-2 mt-4 grid grid-cols-2 gap-1.5 md:col-span-1 md:col-start-2 md:mt-6 md:grid-cols-5 md:gap-x-2">
            {activeInterval.services.map(service => (
              <span
                key={service}
                className="flex min-h-5.5 items-center justify-center border border-black/15 px-1 text-center text-[12px] leading-tight font-light text-[#6b6b6b] md:min-h-8 md:px-3 md:text-[16px]"
                dangerouslySetInnerHTML={{ __html: service }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
