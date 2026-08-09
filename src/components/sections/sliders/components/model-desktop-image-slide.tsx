'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import { CarouselItem } from '@/components/ui/carousel';
import CustomImage from '@/components/general/custom-image';
import { PhotoObject } from '@/lib/cms/types';

export default function ModelDesktopImageSlide({
  data,
}: BannerCarouselRendererProps<PhotoObject>) {
  return (
    <CarouselItem className="mx-auto w-full px-3!">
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
