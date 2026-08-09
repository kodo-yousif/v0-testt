'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import { CarouselItem } from '@/components/ui/carousel';
import CustomImage from '@/components/general/custom-image';
import { toPlainText } from '@/lib/utils';
import { CarouselCard } from '../card-carousel';

export default function CardCarouselSlide({
  data,
  isActive,
}: BannerCarouselRendererProps<CarouselCard>) {
  return (
    <CarouselItem className="flex w-full basis-auto items-center justify-center md:w-[70vw]! md:px-[6.5vw] lg:w-[60vw]!">
      {/* w-full keeps the slide at the item's width — without it the flex item
          falls back to the image's intrinsic width and low-res sources render
          smaller than the slot. */}
      <div className="relative w-full">
        <CustomImage
          priority
          src={data.image}
          alt={toPlainText(data.subtitle)}
          data-active={isActive}
          className="relative! aspect-video h-auto w-full object-cover object-center"
        />

        <div className="absolute bottom-0 z-10 h-1/4 w-full bg-linear-to-t from-black/20 to-transparent" />
      </div>
    </CarouselItem>
  );
}
