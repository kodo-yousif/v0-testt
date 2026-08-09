'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import { CarouselItem } from '@/components/ui/carousel';
import CustomImage from '@/components/general/custom-image';
import { PhotoObject } from '@/lib/cms/types';

export default function ModelImageSlide({
  data,
}: BannerCarouselRendererProps<PhotoObject>) {
  return (
    <CarouselItem className="flex size-full basis-auto items-center justify-center">
      <CustomImage
        priority
        alt="model image"
        fetchPriority="high"
        src={data?.Url || ''}
        className="mx-auto h-full w-auto max-w-full *:object-contain"
      />
    </CarouselItem>
  );
}
