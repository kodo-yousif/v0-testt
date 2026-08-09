'use client';

import { BannerCarouselRendererProps } from '@/components/general/banner-carousel';
import { CarouselItem, useCarousel } from '@/components/ui/carousel';
import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import { VehicleModel } from '@/lib/cms/types';

export default function ModelSelectionSlide({
  data,
  index,
  isActive,
  activeIndex,
}: BannerCarouselRendererProps<VehicleModel>) {
  const { api } = useCarousel();

  return (
    <CarouselItem
      onClick={() => {
        api?.scrollTo(index);
      }}
      className={cn('w-fit basis-auto px-2 py-2 md:px-5', {
        'cursor-pointer': index !== activeIndex,
      })}
    >
      <div
        data-active={isActive}
        className="relative flex flex-col items-center opacity-75 transition-opacity duration-300 data-[active='true']:opacity-100"
      >
        <CustomImage
          fieldName="icon"
          alt="model image"
          isCustomFieldName
          data-active={isActive}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          src={data as any}
          className="relative! mx-auto h-auto w-37.5 origin-bottom transition-all duration-300 *:select-none data-[active='true']:scale-105"
        />
        <div
          className={cn('mt-2 w-full px-1 text-center text-[20px] font-light', {
            'toyota-book': isActive,
          })}
          dangerouslySetInnerHTML={{ __html: data.displayName }}
        />
      </div>
    </CarouselItem>
  );
}
