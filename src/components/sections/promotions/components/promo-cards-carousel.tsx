'use client';

import { useEffect, useState } from 'react';
import { EmblaOptionsType } from 'embla-carousel';
import SectionHeading from '@/components/general/section-heading';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import { Promotion } from '@/types/promotion';
import PromoCard from './promo-card';
import PromoCarouselNav from './promo-carousel-nav';

type Props = {
  id: string;
  title: string;
  description: string;
  previousLabel: string;
  nextLabel: string;
  slideLabel: string;
  items: Promotion[];
};

// No loop: the dots double as a position indicator for a long list, so the
// arrows have to be able to hit an end and disable. `inViewThreshold` is what
// drives the fade below — a card only counts as in view once it is (almost)
// completely inside the track.
const OPTIONS: EmblaOptionsType = {
  align: 'start',
  containScroll: 'trimSnaps',
  inViewThreshold: 0.95,
};

export default function PromoCardsCarousel({
  id,
  title,
  items,
  nextLabel,
  slideLabel,
  description,
  previousLabel,
}: Props) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [inView, setInView] = useState<number[]>([]);

  useEffect(() => {
    if (!api) return;

    const sync = () => setInView(api.slidesInView());

    sync();
    api.on('slidesInView', sync);
    api.on('reInit', sync);

    return () => {
      api.off('slidesInView', sync);
      api.off('reInit', sync);
    };
  }, [api]);

  // Before embla reports (and if JS never runs) every card stays visible, so
  // the section is never blank.
  const isVisible = (index: number) =>
    inView.length === 0 || inView.includes(index);

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />

      {/* Drop shadow, hover scale and the overhanging ribbon all live outside
          the card box, so the track does NOT clip — clipping it cut the shadow,
          and the usual workarounds (padding, negative margins, clip margins)
          either shift embla's alignment or let the next card peek in. Instead
          the cards that are not fully in view fade out, which hides them just
          as well and leaves every visible card's shadow intact. The track
          itself is kept off the page's horizontal scroll by `body`'s
          `overflow-x: hidden`. Slide widths are gap-aware
          (`calc(25% - 22.5px)` at 4 up) so the last visible card sits flush
          with the container edge. */}
      <Carousel
        opts={OPTIONS}
        setApi={setApi}
        className="mt-8 *:data-[slot=carousel-content]:overflow-visible md:mt-10"
      >
        <CarouselContent className="mx-0 gap-5 md:gap-7.5">
          {items.map((item, index) => (
            <CarouselItem
              key={item.slug}
              aria-hidden={!isVisible(index)}
              className={cn(
                'basis-full transition-opacity duration-150 sm:basis-[calc(50%-10px)] lg:basis-[calc(33.333%-20px)] xl:basis-[calc(25%-22.5px)]',
                !isVisible(index) && 'opacity-0'
              )}
            >
              <PromoCard promotion={item} />
            </CarouselItem>
          ))}
        </CarouselContent>

        <PromoCarouselNav
          api={api}
          nextLabel={nextLabel}
          slideLabel={slideLabel}
          previousLabel={previousLabel}
        />
      </Carousel>
    </section>
  );
}
