'use client';

import { useCallback, useEffect, useState } from 'react';
import { EmblaOptionsType } from 'embla-carousel';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import SectionHeading from '@/components/general/section-heading';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { CtaData } from '@/components/sections/components/cta-button';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';
import ModelLineupCard from './components/model-lineup-card';

export type ModelLineupSpec = {
  icon: string;
  label: string;
};

export type ModelLineupItem = {
  title: string;
  description: string;
  /** Two or more images turn the card photo into a gallery with dash controls. */
  images: { image: string; imageAlt: string }[];
  specs: ModelLineupSpec[];
  price: string;
  cta: CtaData;
};

export type ModelLineupCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  /** Small word in front of every card price ("от"). */
  priceLabel: string;
  prevLabel: string;
  nextLabel: string;
  items: ModelLineupItem[];
};

// `inViewThreshold` is what drives the fade below — a card only counts as in
// view once it is (almost) completely inside the track.
const OPTIONS: EmblaOptionsType = {
  align: 'start',
  containScroll: 'trimSnaps',
  inViewThreshold: 0.95,
};

/**
 * The model lineup as a snapping card slider — four cards per view on wide
 * desktops, one per view on mobile. Wide desktops steer with the arrows sitting
 * in the page margin beside the track; every narrower screen gets the control
 * row underneath instead, so an arrow is never laid over a card.
 */
export default function ModelLineupCards({
  id,
  title,
  description,
  priceLabel,
  prevLabel,
  nextLabel,
  items,
}: ModelLineupCardsProps) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [snaps, setSnaps] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);
  const [inView, setInView] = useState<number[]>([]);

  const onSelect = useCallback((carousel: NonNullable<CarouselApi>) => {
    setSelected(carousel.selectedScrollSnap());
  }, []);

  // The snap count is breakpoint-dependent (1 card per view vs 4), so it is
  // re-read on every reInit rather than derived from `items`.
  useEffect(() => {
    if (!api) return;

    const sync = () => {
      setSnaps(api.scrollSnapList());
      setInView(api.slidesInView());
      onSelect(api);
    };

    sync();
    api.on('reInit', sync);
    api.on('slidesInView', sync);
    api.on('select', onSelect);

    return () => {
      api.off('reInit', sync);
      api.off('slidesInView', sync);
      api.off('select', onSelect);
    };
  }, [api, onSelect]);

  // Before embla reports (and if JS never runs) every card stays visible, so
  // the section is never blank.
  const isVisible = (index: number) =>
    inView.length === 0 || inView.includes(index);

  const arrows = {
    prev: {
      label: prevLabel,
      onClick: () => api?.scrollPrev(),
      disabled: !api?.canScrollPrev(),
    },
    next: {
      label: nextLabel,
      onClick: () => api?.scrollNext(),
      disabled: !api?.canScrollNext(),
    },
  };

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading
        noPadding
        title={title}
        description={description}
        classNames="[&_.paragraph]:line-clamp-3 [&_.paragraph>p]:line-clamp-3"
      />

      <div className="mt-8 md:mt-13">
        <div className="relative">
          {/* Two things keep the card shadows intact without the track running
              off the page. The embla viewport is padded (with the negative
              margin handing the space straight back to the layout) so its clip
              box reaches 24px into the page gutter — always inside the viewport,
              since that gutter is either `standard-padding` or the centred
              container's margin — which is well past the shadow's ~13px reach.
              `w-auto` is required, or `w-full` pins the width and the padding
              eats the track instead of widening the clip box. And the cards that
              are not fully in view fade out, so none of them peeks into that
              gutter. Slide widths are gap-aware (`calc(25% - 19.5px)` at 4 up)
              so the outermost cards sit flush with the container edge. */}
          <Carousel
            opts={OPTIONS}
            setApi={setApi}
            className="w-full [&>div]:-mx-6 [&>div]:-mt-2 [&>div]:-mb-10 [&>div]:w-auto [&>div]:px-6 [&>div]:pt-2 [&>div]:pb-10"
          >
            {/* Four per view only where the design's 360px card fits; below
                that the count drops so the card keeps sane proportions. */}
            <CarouselContent className="mx-0 items-stretch gap-5 md:gap-6.5">
              {items.map((item, index) => (
                <CarouselItem
                  key={index}
                  aria-hidden={!isVisible(index)}
                  className={cn(
                    'basis-full transition-opacity duration-150 md:basis-[calc(50%-13px)] xl:basis-[calc(33.333%-17.34px)] 2xl:basis-[calc(25%-19.5px)]',
                    !isVisible(index) && 'opacity-0'
                  )}
                >
                  <ModelLineupCard item={item} priceLabel={priceLabel} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <SliderArrow
            direction="prev"
            {...arrows.prev}
            className="absolute top-1/2 -left-11 z-10 hidden -translate-y-1/2 min-[1616px]:flex"
          />
          <SliderArrow
            direction="next"
            {...arrows.next}
            className="absolute top-1/2 -right-11 z-10 hidden -translate-y-1/2 min-[1616px]:flex"
          />
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 min-[1616px]:hidden">
          <SliderArrow
            direction="prev"
            {...arrows.prev}
            className="hidden md:flex"
          />

          <div className="flex items-center gap-2.75">
            {snaps.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={items[index]?.title ?? `${index + 1}`}
                aria-current={index === selected}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  'size-2.25 cursor-pointer rounded-full transition-colors',
                  index === selected ? 'bg-primary' : 'bg-[#D9D9D9]'
                )}
              />
            ))}
          </div>

          <SliderArrow
            direction="next"
            {...arrows.next}
            className="hidden md:flex"
          />
        </div>
      </div>
    </section>
  );
}

function SliderArrow({
  direction,
  label,
  onClick,
  disabled,
  className,
}: {
  direction: 'prev' | 'next';
  label: string;
  onClick: () => void;
  disabled: boolean;
  className?: string;
}) {
  const Icon = direction === 'prev' ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'size-7.25 shrink-0 cursor-pointer items-center justify-center transition disabled:cursor-default disabled:opacity-40',
        direction === 'prev'
          ? 'bg-[#F1F1F1] text-[#1E1E1E] hover:bg-[#E4E4E4]'
          : 'bg-primary text-white hover:bg-[#A50000]',
        className
      )}
    >
      <Icon className="size-4" strokeWidth={1.5} />
    </button>
  );
}
