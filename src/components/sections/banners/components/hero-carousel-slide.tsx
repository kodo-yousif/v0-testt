'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import CustomImage from '@/components/general/custom-image';
import { CarouselItem } from '@/components/ui/carousel';
import { SM_BREAKPOINT } from '@/lib/configs';

export type HeroSlide = {
  image: string;
  mobileImage: string;
  imageAlt?: string;
};

export default function HeroCarouselSlide({
  data,
  isActive,
}: BannerCarouselRendererProps<HeroSlide>) {
  return (
    <CarouselItem className="size-full basis-auto">
      <CustomImage
        priority
        alt={data.imageAlt || 'slide image'}
        fetchPriority="high"
        src={data.image}
        data-active={isActive}
        breakPoint={SM_BREAKPOINT}
        mobileSrc={data.mobileImage}
        className="relative! size-full object-cover object-center"
      />
    </CarouselItem>
  );
}
