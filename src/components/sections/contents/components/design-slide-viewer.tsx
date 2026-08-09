'use client';

import { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';

export type DesignSlide = {
  image: string;
  imageAlt: string;
  /** Red glyph tile in the panel's top-right corner. */
  icon: string;
  iconAlt: string;
  title: string;
  description: string;
  /** Red-ticked bullet list — plain strings, one line each. */
  items: string[];
};

/**
 * Photo stage and highlights panel driven by one index: the arrows advance the
 * photo and its copy together.
 *
 * Every photo stays in the DOM (opacity only) so the first one renders without
 * JS and all of the alt text is indexable; the panel renders the active slide
 * alone, the same way the colour panel in `color-position-360` does.
 */
export default function DesignSlideViewer({
  slides,
  prevLabel,
  nextLabel,
  className,
}: {
  slides: DesignSlide[];
  prevLabel: string;
  nextLabel: string;
  className?: string;
}) {
  const [active, setActive] = useState(0);

  const slide = slides[active];
  const go = (next: number) =>
    setActive((next + slides.length) % slides.length);

  return (
    <div
      className={cn(
        'lg:grid lg:grid-cols-[830fr_660fr] lg:items-stretch lg:gap-x-7.5',
        className
      )}
    >
      {/* Wrapper takes the stretch so the photo can never be pulled off its
          aspect ratio when the panel ends up the taller column. */}
      <div>
        <div className="relative aspect-5/2 w-full overflow-hidden lg:aspect-3312/1719">
          {slides.map((item, index) => (
            <CustomImage
              key={index}
              src={item.image}
              alt={item.imageAlt}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className={cn(
                'absolute inset-0 size-full transition-opacity duration-500',
                index === active ? 'opacity-100' : 'opacity-0'
              )}
            />
          ))}

          {slides.length > 1 && (
            <>
              <button
                type="button"
                aria-label={prevLabel}
                onClick={() => go(active - 1)}
                className="absolute top-1/2 left-3 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center bg-[#F1F1F1] text-[#1E1E1E] transition-colors hover:bg-[#E2E2E2] md:left-8 md:size-12"
              >
                <ArrowLeftIcon className="size-4 md:size-5" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                aria-label={nextLabel}
                onClick={() => go(active + 1)}
                className="absolute top-1/2 right-3 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center bg-primary text-white transition-colors hover:bg-[#A50000] md:right-8 md:size-12"
              >
                <ArrowRightIcon
                  className="size-4 md:size-5"
                  strokeWidth={1.5}
                />
              </button>
            </>
          )}
        </div>
      </div>

      {/* flex-1 on the card lets the panel match the photo's height on wide
          screens, which is how the two columns line up in the design. */}
      <div className="mt-7 flex flex-col lg:mt-0">
        <div className="ml-auto h-1 w-1/2 bg-primary md:h-1.5" />

        <div className="flex flex-1 flex-col bg-white px-7 pt-7 pb-8 shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] md:px-11 md:pt-8.25 md:pb-12 md:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]">
          <div className="flex items-start justify-between gap-5 md:gap-8">
            <h3
              className="text-[22px] leading-[120%] font-light md:text-[30.22px]"
              dangerouslySetInnerHTML={{ __html: slide.title }}
            />

            <CustomImage
              src={slide.icon}
              alt={slide.iconAlt}
              sizes="101px"
              className="aspect-416/366 w-12.25 shrink-0 md:w-25.25"
            />
          </div>

          <div
            className="mt-6 text-[13.73px] leading-[170%] font-light text-[#8A8A8A] md:mt-2 md:text-[16.42px]"
            dangerouslySetInnerHTML={{ __html: slide.description }}
          />

          <ul className="ms-0 mt-9 flex flex-col gap-4 md:mt-12 md:gap-6">
            {slide.items.map((item, index) => (
              <li key={index} className="flex items-center gap-3.5 md:gap-5">
                <CheckIcon
                  className="size-4.5 shrink-0 text-primary md:size-6"
                  strokeWidth={3}
                />
                <span
                  className="text-[14.77px] leading-[120%] font-semibold text-[#1E1E1E] md:text-[20.06px]"
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
