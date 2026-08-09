import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import CustomImage from '@/components/general/custom-image';
import { ArrowDown } from 'lucide-react';
import Features from './models-interior-features';
import { SectionFeatures } from '@/lib/cms/types';

export function ModelsInteriorMobile({ slides }: { slides: SectionFeatures }) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={slides.features[0]?.title + 0}
      className="mt-5 mb-10 w-full lg:hidden"
    >
      {slides.features.map((slide, idx) => (
        <AccordionItem
          key={slide?.title + idx}
          value={slide?.title + idx}
          className="relative mb-2 rounded-none border-none bg-black/30 px-5 data-[state=open]:bg-black/0 [&[data-state=open]_.acc-gradient]:opacity-100"
        >
          <CustomImage
            alt={slide.title}
            src={slide.image[0] ? slide.image[0]?.Url || '' : ''}
            className="absolute top-0 left-0 -z-20 size-full translate-z-0 transform-3d *:translate-z-0 *:transform-3d"
          />
          <div className="acc-gradient absolute bottom-0 left-0 -z-10 h-[75%] w-full bg-linear-to-b from-transparent to-black/40 opacity-0 duration-500 ease-in-out" />
          <AccordionTrigger
            className="items-start py-[18px] text-[20px] text-white [&[data-state=open]_.acc-title]:pt-[150px] [&[data-state=open]_.icon]:border-none [&[data-state=open]_.icon]:bg-white [&[data-state=open]_.icon]:text-black"
            icon={
              <div
                key={`icon-${slide?.title}-${idx}`}
                className="icon flex size-[32px] items-center justify-center border border-white text-white"
              >
                <ArrowDown className="transition-transform duration-500" />
              </div>
            }
          >
            <div
              className="acc-title transition-all duration-500"
              dangerouslySetInnerHTML={{ __html: slide?.title || '' }}
            />
          </AccordionTrigger>
          <AccordionContent className="[&[data-state=closed]_.features]:opacity-0">
            <div className="pb-6">
              <Features
                features={
                  Array.isArray(slide?.description)
                    ? slide?.description
                    : slide?.description?.split('\n') || []
                }
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
