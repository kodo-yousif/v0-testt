'use client';

import CustomImage from '@/components/general/custom-image';
import { ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { NewsItem } from '@/lib/cms/get-news';

export default function NewsCard({
  data,
  onOpen,
}: {
  data: NewsItem;
  onOpen?: () => void;
}) {
  const t = useTranslations('General');

  return (
    <div className="flex aspect-250/282.5 h-full w-[250px] shrink-0 origin-top flex-col justify-between overflow-hidden bg-[linear-gradient(to_right,#4B4B4B,#2F2F2F)] shadow-[0.93px_16.66px_26.09px_0px_rgba(56,56,56,0.3)]! transition duration-500 **:select-none md:shadow-[0.93px_16.66px_26.09px_0px_rgba(56,56,56,0.5)]! lg:aspect-300/427 lg:w-75">
      <div className="relative shrink-0">
        <h3
          className="absolute top-0 z-10 w-full px-3 pt-2 text-[12px]! font-light! text-white md:text-[22px]!"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />
        <CustomImage
          priority
          alt={data.imageAlt || data.title}
          mobileSrc={data.mobileBannerImage}
          src={data.bannerImage || undefined}
          className="w-full! [&_img]:aspect-square [&_img]:w-full!"
        />
        <div className="absolute top-0 left-0 h-full w-full bg-linear-to-b from-black/70 via-black/0 to-black/70" />

        <div
          className="absolute bottom-0 z-10 w-full px-3 pb-3 text-[9px]! font-light text-white md:text-[19px]!"
          dangerouslySetInnerHTML={{ __html: data.subtitle }}
        />
      </div>
      <div className="flex flex-1 flex-col justify-between px-3 text-white/74 lg:py-4">
        <div
          className="hidden! text-sm! font-light! lg:line-clamp-3!"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        <div className="flex -translate-y-0.5 justify-end py-2 lg:mt-4 lg:translate-y-0 lg:py-0">
          <button
            onClick={onOpen}
            className="flex cursor-pointer items-center gap-1 text-[11px] text-[#979797] transition duration-500 hover:text-white md:text-[13px]"
          >
            {t('readMore')}
            <ChevronRight className="size-4 translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
