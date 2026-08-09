'use client';

import { useState } from 'react';
import BannerCarousel from '@/components/general/banner-carousel';
import { EmblaOptionsType } from 'embla-carousel';
import StoryBar from '@/components/progress-bar/story-bar';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import PromoOfferButton from '@/components/sections/components/promo-offer-button';
import { FeaturedPromotion } from '@/types/promotion';
import { cn } from '@/lib/utils';
import PromoHeroSlide from './promo-hero-slide';

const OPTIONS: EmblaOptionsType = { loop: true, duration: 50 };

export default function PromoHeroSlideshow({
  id,
  items,
}: {
  id: string;
  items: FeaturedPromotion[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activePromo = items[activeIndex] ?? items[0];

  return (
    <BannerWrapper id={id} socialMedia>
      <div className="relative z-10 size-full">
        <BannerCarousel
          id={id}
          opts={OPTIONS}
          items={items}
          autoplay={false}
          Render={PromoHeroSlide}
          stopOnFocusIn={false}
          stopOnInteraction={false}
          onChange={setActiveIndex}
        >
          {/* Sits outside the carousel track, so only the photo slides. */}
          {/* Two-layer text shadow: a tight one that hardens the glyph edges
              against light patches in the photo, and a wide soft pool that
              separates the whole block from the image. One wide layer alone
              just greys the copy without sharpening it. */}
          <div className="pointer-events-none absolute inset-x-0 top-[16%] z-1 flex flex-col items-center px-6 text-center text-white select-none [text-shadow:0_1px_3px_rgba(0,0,0,0.70),0_3px_20px_rgba(0,0,0,0.65)] md:top-[22%]">
            {/* Every promo's copy is stacked in ONE grid cell. The cell keeps
                the height of the tallest entry, which is what holds the button
                below it perfectly still while the copy swaps — and every
                title/description stays in the DOM (crawlable) at opacity 0.
                The outgoing block clears out before the incoming one arrives,
                otherwise two texts ghost over each other at mid-fade. */}
            <div className="grid w-full justify-items-center">
              {items.map((item, index) => {
                // The first slide carries the page's single <h1>; the rest are
                // <h2> so the outline stays valid no matter how many
                // promotions are featured.
                const Heading = index === 0 ? 'h1' : 'h2';
                const isActive = index === activeIndex;

                return (
                  <div
                    key={item.slug}
                    className={cn(
                      'col-start-1 row-start-1 flex w-full flex-col items-center transition-opacity',
                      isActive
                        ? 'opacity-100 delay-200 duration-500 ease-out'
                        : 'opacity-0 duration-200 ease-in'
                    )}
                  >
                    <Heading
                      dangerouslySetInnerHTML={{ __html: item.hero.title }}
                      className="toyota-book text-[28px] leading-[112%] sm:text-[40px] lg:text-[52px] xl:text-[60px]"
                    />
                    {!!item.hero.description && (
                      <div
                        dangerouslySetInnerHTML={{
                          __html: item.hero.description,
                        }}
                        className="mt-3 max-w-150 text-[13px] leading-relaxed font-light text-white/90 sm:mt-4 sm:text-[15px] lg:max-w-160 lg:text-[17px]"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* One button for the whole slideshow — it never re-renders in a
                new position, it just re-points at the promo on screen. */}
            <div className="pointer-events-auto">
              <PromoOfferButton
                text={activePromo.hero.buttonText}
                dialog={activePromo.dialog}
                className="shadow-[0_4px_10px_rgba(0,0,0,0.40),0_10px_30px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 h-1 w-full max-w-[80vw] -translate-x-1/2 sm:max-w-125 lg:bottom-20">
            <StoryBar duration={5000} id={id} pauseWhenHidden />
          </div>
        </BannerCarousel>
      </div>
    </BannerWrapper>
  );
}
