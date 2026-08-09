'use client';

import { CarouselItem } from '@/components/ui/carousel';
import CustomImage from '@/components/general/custom-image';
import { ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaDialog from '@/components/general/toyota-dialog';
import { InitiativeItem } from '../auto-scroll-cards';

export default function InitiativeCard({
  data,
  id,
  index,
}: {
  data: InitiativeItem;
  id?: string;
  index: number;
}) {
  const t = useTranslations('General');

  return (
    <CarouselItem className="basis-auto overflow-visible px-2.5 lg:px-3 2xl:px-5">
      <div className="relative flex h-full max-w-62.5 flex-col shadow-[0.46px_8.28px_12.98px_rgba(56,56,56,0.17)] transition duration-300 hover:scale-105 md:max-w-100 md:shadow-[0.93px_16.66px_26.09px_rgba(56,56,56,0.17)]">
        <div className="aspect-video w-62.5 shrink-0 md:w-100">
          <CustomImage src={data.image} className="aspect-video w-full" />
        </div>
        <ToyotaBox className="mt-1 flex flex-1 flex-col md:mt-2">
          <div className="mt-1 flex flex-1 flex-col pb-2 md:pb-5">
            <div className="flex flex-1 flex-col justify-between px-3 md:px-5 xl:px-7">
              <div className="flex-1 shrink-0">
                <h3
                  className="mb-2 text-[8px] text-[#a3a3a3] md:mb-3 md:text-[14px] md:text-black"
                  dangerouslySetInnerHTML={{ __html: data.subtitle }}
                />

                <h3
                  title={data.title}
                  className="mb-2 line-clamp-1 text-[14px] font-light text-black md:mb-4 md:text-[28px]"
                  dangerouslySetInnerHTML={{ __html: data.title }}
                />
                <div
                  dangerouslySetInnerHTML={{ __html: data.description }}
                  className="paragraph mb-4 line-clamp-3! hidden flex-1! overflow-hidden font-light text-ellipsis *:text-[14px]! md:block"
                />
              </div>
              <div className="flex w-full justify-end md:justify-start">
                <ToyotaDialog
                  id={`${id}-${index}`}
                  trigger={
                    <button
                      type="button"
                      aria-label={data.title}
                      className="flex cursor-pointer items-center text-[11px] text-[#979797] transition duration-300 md:text-[12px] [&:hover,&:focus,&:active]:text-black"
                    >
                      {t('readMore')}
                      <ChevronRight className="size-4 translate-y-0.5" />
                    </button>
                  }
                >
                  <div className="flex max-h-[80dvh] flex-col overflow-hidden text-white">
                    <CustomImage
                      src={data.image}
                      className="mb-2 aspect-video w-full shrink-0 md:mb-4"
                    />
                    <div className="flex-1 overflow-y-auto pe-2">
                      <h1
                        className="text-3xl"
                        dangerouslySetInnerHTML={{ __html: data.title }}
                      />
                      <h1
                        className="mt-2 mb-10 flex gap-2 font-light"
                        dangerouslySetInnerHTML={{ __html: data.subtitle }}
                      />
                      <div
                        className="paragraph"
                        dangerouslySetInnerHTML={{ __html: data.description }}
                      />
                    </div>
                  </div>
                </ToyotaDialog>
              </div>
            </div>
          </div>
        </ToyotaBox>
      </div>
    </CarouselItem>
  );
}
