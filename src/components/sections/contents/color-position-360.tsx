'use client';

import { useRef, useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import Car360Viewer from './components/car-360-viewer';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';

type ColorOption = {
  name: string;
  /** Fill of the swatch chip. */
  swatch: string;
  /** Body colour applied to the 3D model — any CSS colour. */
  paintColor: string;
  /** Studio still of the car in this colour: the stage until 360 is opened,
   *  the thumbnail strip entry, and the viewer's poster. */
  image: string;
  imageAlt: string;
  description: string;
};

type Trim = {
  name: string;
  /** Colours offered on this trim — trims don't all share a palette. */
  colors: ColorOption[];
};

type Badge360 = {
  image: string;
  imageAlt: string;
  openLabel: string;
  closeLabel: string;
};

type Viewer360 = {
  /** .glb path under public/. */
  modelSrc: string;
  modelAlt: string;
  /** Model materials whose name starts with one of these get the paint colour. */
  paintMaterials: string[];
  loadingLabel: string;
  /** Shown in place of the badge when 3D can't run (no WebGL, failed fetch). */
  unavailableLabel: string;
};

export type ColorPosition360Props = SectionBaseProps & {
  title: string;
  trims: Trim[];
  cta: CtaData;
  prevLabel: string;
  nextLabel: string;
  scrollColorsLabel: string;
  badge: Badge360;
  viewer: Viewer360;
};

/**
 * Colour picker for one model: a thumbnail strip of every finish over a stage
 * that flips between the studio still and an interactive 360° model, beside a
 * panel with trim tabs, swatches and the selected colour's copy.
 *
 * The still is always in the DOM under the viewer, so the section renders and
 * indexes fine with no JS, no WebGL and no 3D download.
 */
export default function ColorPosition360({
  id,
  title,
  trims,
  cta,
  prevLabel,
  nextLabel,
  scrollColorsLabel,
  badge,
  viewer,
}: ColorPosition360Props) {
  const [activeTrim, setActiveTrim] = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [show360, setShow360] = useState(false);
  const [viewerFailed, setViewerFailed] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const colors = trims[activeTrim].colors;
  // Palettes differ per trim, so the old index can be out of range for a beat.
  const color = colors[activeColor] ?? colors[0];

  const selectTrim = (index: number) => {
    setActiveTrim(index);
    setActiveColor(0);
  };

  const goToColor = (next: number) =>
    setActiveColor((next + colors.length) % colors.length);

  const scrollColors = () =>
    stripRef.current?.scrollBy({
      left: stripRef.current.clientWidth * 0.8,
      behavior: 'smooth',
    });

  const failViewer = () => {
    setViewerFailed(true);
    setShow360(false);
  };

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      {/* ── Colour thumbnails ──────────────────────────────────────────── */}
      <div className="relative mt-4 lg:mt-8">
        <div
          ref={stripRef}
          className="no-scrollbar flex snap-x snap-mandatory items-stretch overflow-x-auto lg:justify-center"
        >
          {colors.map((option, index) => (
            <button
              key={`${option.name}-${index}`}
              type="button"
              aria-label={option.name}
              aria-pressed={index === activeColor}
              onClick={() => setActiveColor(index)}
              // The separator is a centred pseudo-rule rather than a divider
              // border, so it can sit shorter than the thumbnail it follows.
              className="relative flex shrink-0 cursor-pointer snap-start items-center px-2.5 before:absolute before:top-1/2 before:left-0 before:h-7 before:w-0.5 before:-translate-y-1/2 before:bg-black first:before:hidden lg:px-5 lg:before:h-12"
            >
              <CustomImage
                src={option.image}
                alt={option.imageAlt}
                sizes="(min-width: 1024px) 150px, 70px"
                className={cn(
                  'aspect-740/394 w-17.5 transition-transform duration-300 *:object-contain lg:w-36.75',
                  index === activeColor && 'scale-110'
                )}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={scrollColorsLabel}
          onClick={scrollColors}
          className="mt-1 ml-auto flex size-8 cursor-pointer items-center justify-center text-[#8A8A8A] transition-colors hover:text-[#1E1E1E] lg:hidden"
        >
          <ArrowRightIcon className="size-4.5" strokeWidth={1.25} />
        </button>
      </div>

      <div className="mt-4 flex flex-col lg:mt-6 lg:grid lg:grid-cols-[880fr_600fr] lg:items-start lg:gap-x-10">
        {/* ── Stage ────────────────────────────────────────────────────── */}
        <div className="relative">
          <div className="relative aspect-880/533 w-full">
            <CustomImage
              src={color.image}
              alt={color.imageAlt}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="absolute inset-0 size-full *:object-contain"
            />

            {show360 && !viewerFailed && (
              <Car360Viewer
                src={viewer.modelSrc}
                alt={viewer.modelAlt}
                poster={color.image}
                paintMaterials={viewer.paintMaterials}
                paintColor={color.paintColor}
                loadingLabel={viewer.loadingLabel}
                onFailed={failViewer}
                className="absolute inset-0 size-full"
              />
            )}
          </div>

          {viewerFailed ? (
            <div
              className="absolute top-2 left-2 max-w-45 text-[12px] leading-tight font-light text-[#7A7A7A] lg:top-9 lg:left-6"
              dangerouslySetInnerHTML={{ __html: viewer.unavailableLabel }}
            />
          ) : (
            <button
              type="button"
              onClick={() => setShow360(current => !current)}
              aria-pressed={show360}
              className={cn(
                'absolute top-2 left-2 z-10 size-13 cursor-pointer transition-opacity lg:top-9 lg:left-6 lg:size-15.75',
                show360 ? 'opacity-100' : 'opacity-85 hover:opacity-100'
              )}
            >
              <CustomImage
                src={badge.image}
                alt={badge.imageAlt}
                sizes="63px"
                className="aspect-square size-full"
              />
              <span
                className="sr-only"
                dangerouslySetInnerHTML={{
                  __html: show360 ? badge.closeLabel : badge.openLabel,
                }}
              />
            </button>
          )}
        </div>

        {/* ── Colour panel ─────────────────────────────────────────────── */}
        <div className="mt-6 flex flex-col lg:mt-0">
          <div className="ml-auto h-1.25 w-1/2 bg-primary lg:h-2.25" />

          <div className="bg-white p-6 shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] lg:p-14.5 lg:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]">
            <div className="flex gap-1.5 lg:gap-2.5">
              {trims.map((trim, index) => (
                <button
                  key={trim.name}
                  type="button"
                  aria-pressed={index === activeTrim}
                  onClick={() => selectTrim(index)}
                  className={cn(
                    'flex-1 cursor-pointer px-1 py-2.5 text-[10px] whitespace-nowrap uppercase transition-colors lg:py-3 lg:text-[13px]',
                    index === activeTrim
                      ? 'bg-primary font-semibold text-white'
                      : 'border border-[#D6D6D6] font-light text-[#9C9C9C] hover:border-[#1E1E1E] hover:text-[#1E1E1E]'
                  )}
                  dangerouslySetInnerHTML={{ __html: trim.name }}
                />
              ))}
            </div>

            {/* Fixed-width chips spread across the panel, as drawn. */}
            <div className="mt-6 grid grid-cols-[repeat(4,44px)] justify-between gap-y-4.5 lg:mt-8 lg:grid-cols-[repeat(4,63px)] lg:gap-y-6.25">
              {colors.map((option, index) => (
                <button
                  key={`${option.name}-${index}`}
                  type="button"
                  aria-label={option.name}
                  aria-pressed={index === activeColor}
                  onClick={() => setActiveColor(index)}
                  style={{ backgroundColor: option.swatch }}
                  className={cn(
                    'aspect-square w-full cursor-pointer transition-colors',
                    index === activeColor
                      ? 'border-2 border-[#1E1E1E]'
                      : 'border border-black/12 hover:border-black/40'
                  )}
                />
              ))}
            </div>

            <div className="mt-6 border-t border-black/10 lg:mt-6" />

            <div className="mt-4 flex justify-end gap-2.5 lg:mt-5">
              <button
                type="button"
                aria-label={prevLabel}
                onClick={() => goToColor(activeColor - 1)}
                className="flex size-10 cursor-pointer items-center justify-center bg-[#F1F1F1] text-[#1E1E1E] transition-colors hover:bg-[#E2E2E2] lg:size-8.75"
              >
                <ArrowLeftIcon
                  className="size-4 lg:size-3.5"
                  strokeWidth={1.5}
                />
              </button>
              <button
                type="button"
                aria-label={nextLabel}
                onClick={() => goToColor(activeColor + 1)}
                className="flex size-10 cursor-pointer items-center justify-center bg-primary text-white transition-colors hover:bg-[#A50000] lg:size-8.75"
              >
                <ArrowRightIcon
                  className="size-4 lg:size-3.5"
                  strokeWidth={1.5}
                />
              </button>
            </div>

            <h3
              className="mt-3 border-l-3 border-primary pl-4 text-[26px] leading-tight font-semibold lg:mt-4 lg:text-[34px]"
              dangerouslySetInnerHTML={{ __html: color.name }}
            />

            <div
              className="mt-4 text-[15px] leading-[170%] font-light text-[#5C5C5C] lg:mt-5 lg:text-[17px]"
              dangerouslySetInnerHTML={{ __html: color.description }}
            />

            <div className="mt-6 lg:mt-8">
              <CtaButton cta={cta}>
                <ToyotaButton
                  text={cta.text ?? ''}
                  className="min-h-12.5! text-[15px]! lg:min-h-11.75! lg:min-w-49.25! lg:text-[15px]!"
                />
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
