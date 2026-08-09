'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import CustomImage from '@/components/general/custom-image';
import { CarouselItem } from '@/components/ui/carousel';

export default function RenderGalleryModalImage({
  isActive,
  data,
}: BannerCarouselRendererProps<string>) {
  return (
    <CarouselItem className="flex size-full items-center justify-center transition-none!">
      <CustomImage
        priority
        src={data}
        fetchPriority="high"
        data-active={isActive}
        alt="slide background"
        className="size-full transition-none! *:object-contain"
      />
    </CarouselItem>
  );
}
