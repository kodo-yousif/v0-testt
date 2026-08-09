'use client';

import { MarqueeItem } from '@/components/ui/shadcn-io/marquee';
import { cn } from '@/lib/utils';
import CustomImage from '@/components/general/custom-image';
import { MarqueeCard } from '../marquee-gallery';

export default function MarqueeGalleryItem({
  data,
  className,
}: {
  data: MarqueeCard;
  className?: string;
}) {
  return (
    <MarqueeItem
      style={{
        width: 300,
        height: 200,
      }}
      className={cn(
        'relative flex items-center justify-center transition duration-500 md:hover:scale-105',
        className
      )}
    >
      <CustomImage
        priority
        src={data.image}
        alt="slide image"
        className="relative! object-cover object-center"
      />

      <div className="absolute bottom-0 z-10 h-full w-full bg-linear-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-3 left-3 z-20 text-white">
        <div
          className="text-[15px] font-bold md:text-[18px]"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />
        <div
          className="text-[15px] font-light md:text-[14px]"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />
      </div>
    </MarqueeItem>
  );
}
