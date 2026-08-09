'use client';

import { useState } from 'react';
import { EmblaOptionsType } from 'embla-carousel';
import { Link } from '@/i18n/navigation';
import BannerCarousel from '@/components/general/banner-carousel';
import LineContent from '@/components/general/LineContent';
import ToyotaButton from '@/components/general/toyota-button';
import StoryBar from '@/components/progress-bar/story-bar';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import BannerTextsContainer from './components/banner-texts-container';
import ModelHeroSlide, { ModelHeroPhoto } from './components/model-hero-slide';
import { cn } from '@/lib/utils';
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';

export type ModelHeroSlideItem = ModelHeroPhoto & {
  slug: string;
  modelName: string;
  title: string;
  description: string;
  href: string;
};

export type ModelHeroCarouselProps = SectionBaseProps &
  BannerOverlayProps & {
    ctaText: string;
    slides: ModelHeroSlideItem[];
  };

const OPTIONS: EmblaOptionsType = { loop: true, duration: 50 };

export default function ModelHeroCarousel({
  id,
  ctaText,
  slides,
  overlays,
}: ModelHeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const carouselId = id ?? 'hero';
  const activeSlide = slides[activeIndex] ?? slides[0];

  if (!activeSlide) return null;

  return (
    <BannerWrapper id={carouselId} socialMedia>
      <div className="relative z-10 size-full">
        <BannerCarousel
          fade
          id={carouselId}
          opts={OPTIONS}
          items={slides}
          autoplay={false}
          Render={ModelHeroSlide}
          stopOnFocusIn={false}
          stopOnInteraction={false}
          onChange={setActiveIndex}
        >
          <BannerTextsContainer>
            <div className="absolute z-10 flex size-full flex-col justify-start pt-[40%] sm:justify-center sm:pt-0">
              {overlays}

              <div className="w-full min-[1568px]:px-0 sm:mx-auto sm:max-w-(--container-width) sm:px-6">
                <div className="grid w-full">
                  {slides.map((slide, index) => {
                    const Heading = index === 0 ? 'h1' : 'h2';
                    const isActive = index === activeIndex;

                    return (
                      <div
                        key={slide.slug}
                        aria-hidden={!isActive}
                        className={cn(
                          'col-start-1 row-start-1 w-full transition-opacity motion-reduce:transition-none',
                          isActive
                            ? 'opacity-100 delay-200 duration-500 ease-out'
                            : 'opacity-0 duration-200 ease-in'
                        )}
                      >
                        <LineContent
                          before={false}
                          className="w-full ps-6 sm:ps-0 sm:[&_.after]:hidden"
                        >
                          <Heading
                            className="max-w-[90%] -translate-y-5 text-[36px] leading-9 font-semibold text-white uppercase sm:max-w-[60%] sm:translate-y-0 sm:text-[48px] sm:leading-[95%] sm:font-bold lg:text-[64px] 2xl:text-[91px]"
                            dangerouslySetInnerHTML={{ __html: slide.title }}
                          />
                        </LineContent>

                        <div
                          className="mt-1 w-full px-6 text-[14px] font-light text-white sm:mt-6 sm:max-w-125 sm:px-0 sm:text-base xl:max-w-[750px] xl:text-lg"
                          dangerouslySetInnerHTML={{
                            __html: slide.description,
                          }}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-[7%] flex justify-center sm:mt-10 sm:justify-start">
                  <Link
                    href={activeSlide.href}
                    aria-label={`${ctaText}: ${activeSlide.modelName}`}
                    className="pointer-events-auto"
                  >
                    <ToyotaButton squeeze text={ctaText} />
                  </Link>
                </div>
              </div>
            </div>
          </BannerTextsContainer>

          <div className="absolute bottom-8 left-1/2 h-1 w-full max-w-[80vw] -translate-x-1/2 sm:max-w-125 lg:bottom-20">
            <StoryBar duration={5000} id={carouselId} pauseWhenHidden />
          </div>
        </BannerCarousel>
      </div>
    </BannerWrapper>
  );
}
