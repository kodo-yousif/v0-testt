'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import CustomImage from '@/components/general/custom-image';
import { CarouselItem } from '@/components/ui/carousel';
import { SM_BREAKPOINT } from '@/lib/configs';

export type ModelHeroPhoto = {
  image: string;
  mobileImage: string;
  imageAlt: string;
};

export default function ModelHeroSlide({
  data,
  index,
}: BannerCarouselRendererProps<ModelHeroPhoto>) {
  const isFirst = index === 0;

  return (
    <CarouselItem className="size-full basis-auto">
      <CustomImage
        src={data.image}
        alt={data.imageAlt}
        priority={isFirst}
        mobileSrc={data.mobileImage}
        breakPoint={SM_BREAKPOINT}
        fetchPriority={isFirst ? 'high' : 'auto'}
        className="relative! size-full object-cover object-center"
      />
    </CarouselItem>
  );
}
