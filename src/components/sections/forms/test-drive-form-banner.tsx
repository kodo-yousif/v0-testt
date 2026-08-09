'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaIcon from '@/components/icons/toyota-icon';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';
import TestDriveFormEmbed from './components/test-drive-form-embed';
import TestDriveOptions from './components/test-drive-options';

export type TestDriveFormOption = {
  id: string;
  text: string;
  formType: string;
  structureUrl: string;
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  extraPayload?: Record<string, unknown>;
};

const SLIDE_MS = 500;
const SWITCH_MS = 1800;

export type TestDriveFormBannerProps = SectionBaseProps & {
  title: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  heading: string;
  description: string;
  optionsLabel: string;
  options: TestDriveFormOption[];
};

export default function TestDriveFormBanner({
  id,
  title,
  image,
  mobileImage,
  imageAlt,
  heading,
  description,
  optionsLabel,
  options,
}: TestDriveFormBannerProps) {
  const [activeId, setActiveId] = useState(options[0]?.id ?? '');
  const [stackHeight, setStackHeight] = useState<number>();
  const [isSwitching, setIsSwitching] = useState(false);
  const [formKeys, setFormKeys] = useState<Record<string, number>>({});
  const panelRefs = useRef(new Map<string, HTMLDivElement>());
  const leftBehind = useRef(new Set<string>());
  const activeIndex = Math.max(
    options.findIndex(option => option.id === activeId),
    0
  );

  useEffect(() => {
    const panel = panelRefs.current.get(activeId);
    if (!panel) return;

    const sync = () => setStackHeight(panel.offsetHeight);
    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [activeId]);

  const rebuildForms = useCallback((ids: string[]) => {
    setFormKeys(keys => {
      const next = { ...keys };
      for (const id of ids) next[id] = (next[id] ?? 0) + 1;
      return next;
    });
  }, []);

  useEffect(() => {
    if (!isSwitching) return;

    const unclip = setTimeout(() => setIsSwitching(false), SWITCH_MS);
    const rebuild = setTimeout(() => {
      const gone = [...leftBehind.current].filter(id => id !== activeId);
      if (!gone.length) return;

      for (const id of gone) leftBehind.current.delete(id);
      rebuildForms(gone);
    }, SLIDE_MS);

    return () => {
      clearTimeout(unclip);
      clearTimeout(rebuild);
    };
  }, [isSwitching, activeId, rebuildForms]);

  const selectOption = (id: string) => {
    if (id === activeId) return;

    leftBehind.current.add(activeId);

    if (leftBehind.current.delete(id)) rebuildForms([id]);

    setIsSwitching(true);
    setActiveId(id);
  };

  const photo = (
    <>
      <CustomImage
        src={image}
        alt={imageAlt}
        mobileSrc={mobileImage}
        className="absolute inset-0 size-full"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/5" />
    </>
  );

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-8">
        <div className="lg:hidden">
          <div className="relative aspect-440/275 w-full">
            {photo}
            <div className="relative flex size-full flex-col justify-end p-6">
              <ToyotaIcon className="mb-auto h-6 w-auto self-start text-white" />
              <h3
                className="toyota-book text-[18px] text-white uppercase"
                dangerouslySetInnerHTML={{ __html: heading }}
              />
              <div
                className="mt-3 text-[13px] leading-snug font-light text-white/90"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            </div>
          </div>

          <TestDriveOptions
            className="mt-7"
            label={optionsLabel}
            options={options}
            activeId={activeId}
            onSelect={selectOption}
          />
        </div>

        {/* Desktop: the photo fills the column and carries the options over its lower edge. */}
        <div className="relative hidden aspect-950/680 min-h-125 lg:block lg:basis-[60%]">
          {photo}
          <div className="relative flex size-full flex-col px-8 pt-8 pb-7 xl:px-14 xl:pt-12 xl:pb-10 2xl:px-24 2xl:pt-16 2xl:pb-14">
            <ToyotaIcon className="mb-auto h-10 w-auto self-start text-white 2xl:h-13" />
            <h3
              className="toyota-book text-[30px] text-white uppercase 2xl:text-[40px]"
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <div
              className="mt-3 max-w-lg text-[16px] font-light text-white/90 2xl:text-[18px]"
              dangerouslySetInnerHTML={{ __html: description }}
            />

            <TestDriveOptions
              overPhoto
              className="mt-9"
              label={optionsLabel}
              options={options}
              activeId={activeId}
              onSelect={selectOption}
            />
          </div>
        </div>

        <div className="lg:basis-[38%]">
          <div className="border border-[#F1F1F1] bg-white px-6 py-9 shadow-[0_11.1px_22.21px_rgba(13,16,45,0.10),0_23.13px_46.27px_rgba(13,16,45,0.10)] lg:px-8 lg:pt-10 lg:pb-9">
            <div
              className={cn(
                'relative transition-[height] duration-500 ease-in-out motion-reduce:transition-none',
                isSwitching && 'overflow-hidden'
              )}
              style={stackHeight ? { height: stackHeight } : undefined}
            >
              {options.map((option, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <div
                    key={option.id}
                    ref={node => {
                      if (node) panelRefs.current.set(option.id, node);
                    }}
                    inert={!isActive}
                    aria-hidden={!isActive}
                    className={cn(
                      'inset-x-0 top-0 transition-[opacity,translate,visibility] duration-500 ease-in-out motion-reduce:transition-none',
                      isActive
                        ? 'visible relative translate-x-0 opacity-100'
                        : 'invisible absolute opacity-0',
                      !isActive &&
                        (idx < activeIndex
                          ? '-translate-x-full'
                          : 'translate-x-full')
                    )}
                  >
                    <div className="text-center">
                      <h3
                        className="text-[24px] text-[#1C244B] uppercase lg:text-[30px]"
                        dangerouslySetInnerHTML={{ __html: option.formTitle }}
                      />
                      <div
                        className="mt-1 text-[16px] font-light text-[#172640]"
                        dangerouslySetInnerHTML={{
                          __html: option.formSubtitle,
                        }}
                      />
                    </div>

                    <div className="mt-7">
                      <TestDriveFormEmbed
                        key={formKeys[option.id] ?? 0}
                        formType={
                          option.formType === 'inquiry'
                            ? 'inquiry'
                            : 'testDrive'
                        }
                        buttonText={option.formButtonText}
                        structureUrl={option.structureUrl}
                        extraPayload={option.extraPayload}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
