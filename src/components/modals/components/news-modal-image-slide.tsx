'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import CustomImage from '@/components/general/custom-image';
import { CarouselItem } from '@/components/ui/carousel';

export default function NewsModalSlideImage({
  data,
  isActive,
}: BannerCarouselRendererProps<{
  title: string;
  description: string;
  image?: string;
  mobileImage?: string;
}>) {
  return (
    <CarouselItem className="flex size-full items-center justify-center">
      <CustomImage
        src={data?.image}
        className="size-full"
        data-active={isActive}
        alt="slide background"
        mobileSrc={data?.mobileImage}
      />
    </CarouselItem>
  );
}
