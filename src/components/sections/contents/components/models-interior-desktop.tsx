'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import CustomImage from '@/components/general/custom-image';
import Features from './models-interior-features';
import { ArrowLeft } from 'lucide-react';
import { SectionFeatures } from '@/lib/cms/types';

export default function ModelsInteriorDesktop({
  slides,
}: {
  slides: SectionFeatures;
}) {
  const [active, setActive] = useState((slides?.features || [])[0]?.title + 0);

  return (
    <div className="my-12 hidden h-161 w-full gap-2.5 overflow-hidden lg:flex 2xl:my-16">
      {slides.features.map((slide, idx) => {
        const isActive = slide.title + idx === active;

        return (
          <div
            key={slide?.title + idx}
            data-state={isActive ? 'open' : 'close'}
            onClick={() => setActive(slide?.title + idx)}
            className={cn(
              'relative flex-[20%] cursor-pointer overflow-hidden bg-black/30 transition-all duration-500 ease-in-out data-[state=open]:flex-[80%] data-[state=open]:bg-black/5! [&[data-state=open]_.acc-gradient]:opacity-100',
              {
                'delay-0 [&_.features]:delay-500': isActive,
                'delay-0 [&_.features]:opacity-0 [&_.features]:delay-0 [&_.features]:duration-100':
                  !isActive,
              }
            )}
          >
            <CustomImage
              alt={slide.title}
              src={slide.image[0] ? slide.image[0]?.Url || '' : ''}
              className="absolute -z-20 size-full translate-z-0 transform-3d *:translate-z-0 *:transform-3d"
            />

            <div className="acc-gradient absolute bottom-0 left-0 -z-10 h-[60%] w-full bg-linear-to-b from-transparent to-black/40 opacity-0 duration-500 ease-in-out" />

            <div
              className="absolute top-[55%] w-fit px-[5%] text-xl font-semibold text-white uppercase transition-all duration-500 lg:text-[20px] 2xl:top-[59%] 2xl:px-[6%] 2xl:text-[32px]"
              dangerouslySetInnerHTML={{ __html: slide?.title || '' }}
            />
            <div className="absolute top-[64%] w-fit px-[5%] transition-all duration-500 2xl:top-[68%] 2xl:px-[6%]">
              <Features
                features={
                  Array.isArray(slide?.description)
                    ? slide?.description
                    : slide?.description?.split('\n') || []
                }
              />
            </div>
            <div
              className={cn(
                'icon absolute right-6 bottom-6 flex size-7.5 items-center justify-center border border-white text-white',
                {
                  'border-none bg-white text-black': isActive,
                }
              )}
            >
              <ArrowLeft className="transition" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
