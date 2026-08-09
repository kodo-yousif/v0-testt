'use client';

import { CarouselApi } from '@/components/ui/carousel';
import { useEffect, useState } from 'react';
import { CarouselCard } from '../card-carousel';

export default function CardCarouselContent({
  items,
  api,
}: {
  api?: CarouselApi | null;
  items: CarouselCard[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    const load = () => {
      const updateIndex = () => {
        setActiveIndex(api.selectedScrollSnap());
      };

      api.on('select', updateIndex);
      updateIndex();

      return () => {
        api.off('select', updateIndex);
      };
    };

    load();
  }, [api]);

  if (!api) return null;

  const showItemIndex = api ? activeIndex : 0;
  return (
    <div className="mt-4 flex w-0 overflow-visible">
      {items.map((item, idx) => (
        <div
          key={idx}
          data-active={showItemIndex === idx}
          className="w-0 opacity-0 transition duration-300 data-[active='true']:opacity-100"
        >
          <div className="w-[calc(100vw-32px)] translate-x-4">
            <div className="flex flex-col lg:mx-auto lg:flex-row lg:items-start lg:gap-[45px] xl:w-[70vw]! 2xl:px-25">
              <h3 className="flex shrink-0 items-baseline text-[90px] lg:text-[132px]">
                <div dangerouslySetInnerHTML={{ __html: item.title }} />
                <div
                  className="-translate-y-1.5 text-[20px] font-light lg:text-[26px]"
                  dangerouslySetInnerHTML={{ __html: item.footer }}
                />
              </h3>
              <div>
                <h4
                  className="font-semibold text-[20xp] lg:mt-8 lg:text-[26px]"
                  dangerouslySetInnerHTML={{ __html: item.subtitle }}
                />
                <p
                  className="paragraph mt-2 lg:mt-3.5"
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
