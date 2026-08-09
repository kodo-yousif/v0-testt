'use client';
import BannerCarousel from '@/components/general/banner-carousel';
import SectionHeading from '@/components/general/section-heading';
import { EmblaOptionsType } from 'embla-carousel';
import CardCarouselSlide from './components/card-carousel-slide';
import CardCarouselProgressBar from './components/card-carousel-progress-bar';
import CardCarouselContent from './components/card-carousel-content';
import CustomImage from '@/components/general/custom-image';
import { CarouselApi } from '@/components/ui/carousel';
import { useState } from 'react';
import { SectionBaseProps } from '@/types/section';

export type CarouselCard = {
  title: string;
  subtitle: string;
  description: string;
  footer: string;
  image: string;
};

export type CardCarouselProps = SectionBaseProps & {
  title: string;
  items: CarouselCard[];
};

const OPTIONS: EmblaOptionsType = {
  loop: true,
  duration: 50,
  align: 'center',
  containScroll: false,
};

export default function CardCarousel({ id, title, items }: CardCarouselProps) {
  const [api, setApi] = useState<CarouselApi | null>(null);

  if (!items.length) return null;

  return (
    <section id={id}>
      <SectionHeading title={title} classNames="container" />

      <div className="relative mt-10 aspect-[1.77] w-full overflow-x-clip md:aspect-[3.119] lg:aspect-[3.78]">
        <CustomImage
          StaticIImage
          alt="belt background"
          src="/general-use/jiggly-horizontal-line.avif"
          className="absolute top-1/2 max-h-full w-auto! max-w-none! min-w-full -translate-y-1/2"
        />
        <BannerCarousel
          id={id}
          items={items}
          opts={OPTIONS}
          autoplay={false}
          Render={CardCarouselSlide}
          externalSetApi={setApi}
        />
      </div>
      <CardCarouselProgressBar useExternalAPi externalApi={api} />
      <CardCarouselContent api={api} items={items} />
    </section>
  );
}
