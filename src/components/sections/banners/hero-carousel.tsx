import BannerCarousel from '@/components/general/banner-carousel';
import { EmblaOptionsType } from 'embla-carousel';
import LineContent from '@/components/general/LineContent';
import StoryBar from '@/components/progress-bar/story-bar';
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';
import HeroCarouselSlide, { HeroSlide } from './components/hero-carousel-slide';
import BannerTextsContainer from './components/banner-texts-container';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import CtaButton, { CtaData } from '../components/cta-button';

export type HeroCarouselProps = SectionBaseProps &
  BannerOverlayProps & {
    title: string;
    description: string;
    cta: CtaData;
    slides: HeroSlide[];
  };

const OPTIONS: EmblaOptionsType = { loop: true, duration: 50 };

export default function HeroCarousel({
  id,
  title,
  description,
  cta,
  slides,
  overlays,
}: HeroCarouselProps) {
  const carouselId = id ?? 'hero';

  return (
    <BannerWrapper id={carouselId} socialMedia>
      <div className="relative z-10 size-full">
        <BannerCarousel
          id={carouselId}
          opts={OPTIONS}
          autoplay={false}
          Render={HeroCarouselSlide}
          stopOnFocusIn={false}
          stopOnInteraction={false}
          items={slides}
        >
          <BannerTextsContainer>
            <div className="absolute z-10 size-full">
              {overlays}

              <LineContent className="mt-[40%] w-full ps-6 sm:mt-[110px] sm:p-0! lg:mt-35 xl:mt-[222px]">
                <div
                  dangerouslySetInnerHTML={{ __html: description }}
                  className="hidden max-w-125 -translate-y-2 text-[14px] font-light text-white sm:block lg:-translate-y-3.5 lg:text-[16px] xl:max-w-[750px] xl:text-[18px]"
                />
                <h2
                  dangerouslySetInnerHTML={{ __html: title }}
                  className="max-w-[75%] -translate-y-4.5 text-[36px] leading-10 font-semibold text-white sm:hidden"
                />
              </LineContent>

              <div className="packed-banner">
                <div
                  className="mx-auto mt-7 w-full text-[14px] font-light text-white sm:hidden"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
                <h2
                  className="mt-[2%] hidden text-4xl leading-8 text-white sm:block lg:mt-[3%] lg:text-5xl lg:leading-13 2xl:mt-[5%] 2xl:text-[85px] 2xl:leading-22 [&_p]:font-semibold!"
                  dangerouslySetInnerHTML={{ __html: title }}
                />
                <div
                  role="region"
                  aria-label="banner actions"
                  className="sm:[&_button]: pointer-events-auto mt-[12%] flex justify-center font-normal sm:mt-[3%] sm:justify-start lg:mt-[5%] [&_button]:text-[16px]! [&_button]:font-light!"
                >
                  <CtaButton cta={cta} />
                </div>
              </div>
            </div>
          </BannerTextsContainer>

          <div className="absolute bottom-8 left-1/2 h-1 w-full max-w-[80vw] -translate-x-1/2 sm:max-w-125 lg:bottom-20">
            <StoryBar duration={5000} id={carouselId} />
          </div>
        </BannerCarousel>
      </div>
    </BannerWrapper>
  );
}
