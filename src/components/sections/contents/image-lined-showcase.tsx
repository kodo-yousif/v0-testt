'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaBox from '@/components/general/toyota-box';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';

type Coords = Partial<Record<'top' | 'left' | 'bottom' | 'right', number>>;

type Hotspot = {
  key: string;
  icon: string;
  /** May contain inline HTML (e.g. `<br/>`). */
  label: string;
  isLeft?: boolean;
  isTopLined?: boolean;
  openedCoords: Coords;
  closedCoords: Coords;
  line: { x1: string; y1: string; x2: string; y2: string };
};

type Part = {
  key: string;
  label: string;
  title: string;
  description: string;
  image: string;
};

export type ImageLinedShowcaseProps = SectionBaseProps & {
  topBanner: string;
  topBannerAlt: string;
  title: string;
  description: string;
  desktopDiagram: string;
  desktopDiagramAspect?: string;
  mobileDiagram: string;
  mobileDiagramAspect?: string;
  diagramAlt: string;
  hotspots: Hotspot[];
  parts: Part[];
};

function InfoSquare(
  props: Hotspot & {
    isSelected: boolean;
    onClick: () => void;
  }
) {
  const coords = props.isSelected ? props.openedCoords : props.closedCoords;

  const styleCoords: Record<string, string> = {};
  Object.entries(coords).forEach(([key, value]) => {
    styleCoords[key] = `${value}%`;
  });

  const x1 = parseFloat(props.line.x1);
  const y1 = parseFloat(props.line.y1);
  const x2 = parseFloat(props.line.x2);
  const y2 = parseFloat(props.line.y2);

  return (
    <>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <motion.line
          initial={false}
          animate={{
            x1: props.isSelected ? x1 : x2,
            y1: props.isSelected ? y1 : y2,
          }}
          x2={x2}
          y2={y2}
          transition={{ duration: 0.5 }}
          stroke="#0063BF"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <button
        style={styleCoords}
        onClick={props.onClick}
        className={cn('absolute cursor-pointer transition-all! duration-500!', {
          'shadow-[2.73px_7.23px_20.72px_0px_rgba(56,56,56,0.17)]':
            props.isSelected,
        })}
      >
        <div className={cn('relative flex')}>
          <div
            className={cn(
              'absolute z-30 h-0.75 w-full bg-[#0063BF]! transition-opacity duration-500',
              {
                'top-0': props.isTopLined,
                'bottom-0': !props.isTopLined,
                'opacity-100': props.isSelected,
                'opacity-0': !props.isSelected,
              }
            )}
          />

          {props.isLeft && (
            <div className="relative z-20 h-10 overflow-hidden sm:h-[7vw]">
              <div
                className={cn(
                  'flex h-10 items-center justify-center bg-white px-4 text-sm leading-3 transition-all duration-500 sm:h-[7vw] md:text-[16px]',
                  { '-ml-87.5 opacity-0': !props.isSelected }
                )}
              >
                <span
                  className="text-center"
                  dangerouslySetInnerHTML={{ __html: props.label }}
                />
              </div>
            </div>
          )}

          <CustomImage
            src={props.icon}
            className="relative z-10 h-10 w-auto *:h-10 *:w-auto sm:h-auto sm:w-[7vw]"
          />

          {!props.isLeft && (
            <div className="relative z-20 h-10 overflow-hidden sm:h-[7vw]">
              <div
                className={cn(
                  'flex h-10 items-center justify-center bg-white px-4 text-sm leading-3 transition-all duration-500 sm:h-[7vw] md:text-[16px]',
                  { '-ml-87.5 opacity-0': !props.isSelected }
                )}
              >
                <span
                  className="text-left"
                  dangerouslySetInnerHTML={{ __html: props.label }}
                />
              </div>
            </div>
          )}
        </div>
      </button>
    </>
  );
}

function HotspotOverlay({ hotspots }: { hotspots: Hotspot[] }) {
  const [selectedKey, setSelectedKey] = useState(hotspots[0]?.key ?? '');

  return (
    <>
      {hotspots.map(hotspot => (
        <InfoSquare
          {...hotspot}
          key={hotspot.key}
          isSelected={selectedKey === hotspot.key}
          onClick={() => setSelectedKey(hotspot.key)}
        />
      ))}
    </>
  );
}

function PartsAccordion({ parts }: { parts: Part[] }) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={(parts[1] ?? parts[0])?.key}
      className="mt-5 w-full lg:hidden"
    >
      {parts.map(part => (
        <AccordionItem
          key={part.key}
          value={part.key}
          className="relative mb-2 overflow-hidden rounded-none border-none px-5 [&[data-state=open]_.acc-bg-closed]:opacity-0 [&[data-state=open]_.acc-gradient]:opacity-100"
        >
          <CustomImage
            src={part.image}
            alt={part.label}
            className="absolute top-0 left-0 -z-20 size-full object-cover"
          />
          <div className="acc-bg-closed absolute top-0 left-0 -z-10 h-full w-full bg-linear-to-b from-black/50 to-black/80 opacity-100 transition-opacity duration-500 ease-in-out" />
          <div className="acc-gradient absolute bottom-0 left-0 -z-10 h-[75%] w-full bg-linear-to-b from-transparent to-black/70 opacity-0 transition-opacity duration-500 ease-in-out" />
          <AccordionTrigger
            className="cursor-pointer items-start py-4.5 text-[18px] text-white uppercase [&[data-state=open]_.acc-title]:pt-40 [&[data-state=open]_.icon]:border-none [&[data-state=open]_.icon]:bg-hev-gradient"
            icon={
              <div className="icon flex size-8 shrink-0 items-center justify-center border border-white text-white">
                <ArrowDown className="transition-transform duration-500" />
              </div>
            }
          >
            <div
              className="acc-title font-medium tracking-wide transition-all duration-500"
              dangerouslySetInnerHTML={{ __html: part.label }}
            />
          </AccordionTrigger>
          <AccordionContent>
            <div className="pb-6 text-[14px] font-light text-white">
              {part.title} — {part.description}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

function PartsCards({ parts }: { parts: Part[] }) {
  return (
    <div className="mt-8 hidden grid-cols-5 gap-4 lg:grid">
      {parts.map(part => (
        <ToyotaBox
          key={part.key}
          className="flex flex-col overflow-hidden pt-0! md:pt-0! [&_.belt]:hidden"
        >
          <div className="aspect-280/170 w-full overflow-hidden">
            <CustomImage
              src={part.image}
              alt={part.label}
              className="size-full object-cover"
            />
          </div>
          <div className="ml-auto h-0.75 w-1/2 bg-hev-gradient md:h-[8.5px]" />
          <div className="p-3 pt-2">
            <div
              className="text-[16px] leading-tight font-semibold"
              dangerouslySetInnerHTML={{ __html: part.title }}
            />
            <div className="text-[14px] font-light">— {part.description}</div>
          </div>
        </ToyotaBox>
      ))}
    </div>
  );
}

export default function ImageLinedShowcase({
  id,
  topBanner,
  topBannerAlt,
  title,
  description,
  desktopDiagram,
  desktopDiagramAspect,
  mobileDiagram,
  mobileDiagramAspect,
  diagramAlt,
  hotspots,
  parts,
}: ImageLinedShowcaseProps) {
  return (
    <section id={id}>
      <div className="container">
        <CustomImage
          src={topBanner}
          alt={topBannerAlt}
          className="h-auto w-full"
        />
      </div>

      <div className="standard-padding container mt-6 lg:mt-12.5">
        <SectionHeading noPadding title={title} />

        <div
          className="paragraph"
          dangerouslySetInnerHTML={{ __html: description || '' }}
        />

        <CustomImage
          src={desktopDiagram}
          alt={diagramAlt}
          aspectRatio={desktopDiagramAspect}
          className="mx-auto hidden h-auto w-full object-contain lg:mt-20 lg:block"
        />

        <div className="relative my-6 lg:hidden">
          <CustomImage
            alt={diagramAlt}
            src={mobileDiagram}
            aspectRatio={mobileDiagramAspect}
            className="mx-auto h-auto w-full"
          />
          <HotspotOverlay hotspots={hotspots} />
        </div>

        <PartsAccordion parts={parts} />

        <PartsCards parts={parts} />
      </div>
    </section>
  );
}
