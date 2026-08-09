'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import CustomImage from '@/components/general/custom-image';
import { CarouselItem } from '@/components/ui/carousel';

export default function ExpandingHorizonsSlide({
  data,
}: BannerCarouselRendererProps<string>) {
  return (
    <CarouselItem className="flex w-full items-center justify-center">
      <CustomImage
        src={data}
        alt="slide image"
        className="relative! size-full"
      />
    </CarouselItem>
  );
}
