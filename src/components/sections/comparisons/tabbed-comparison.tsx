'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TriangleIcon } from 'lucide-react';
import SectionHeading from '@/components/general/section-heading';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import ActionButton from '@/components/sections/components/action-button';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';

type Stat = {
  value: string;
  unit: string;
  delta?: string;
};

type ComparisonCard = {
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  pill?: string;
  fuel: Stat;
  power: Stat;
};

type FeatureBlock = {
  image: string;
  title: string;
  content: string;
};

type ComparisonModel = {
  code: string;
  name: string;
  tabImage: string;
  whiteIcon: string;
  blackIcon: string;
  hybrid: ComparisonCard;
  petrol: ComparisonCard;
};

type Texts = {
  sectionTitle: string;
  reserveTestDrive: string;
  bookNow: string;
  vs: string;
  fuelLabel: string;
  powerLabel: string;
};

type Icons = {
  fuel: string;
  power: string;
  hevLight: string;
  hevDark: string;
  gasoline: string;
};

export type TabbedComparisonProps = SectionBaseProps & {
  texts: Texts;
  icons: Icons;
  features: FeatureBlock[];
  models: ComparisonModel[];
};

type Variant = 'hybrid' | 'petrol';

function ModelTabs({
  selected,
  onSelect,
  models,
  icons,
}: {
  selected: number;
  onSelect: (index: number) => void;
  models: ComparisonModel[];
  icons: Icons;
}) {
  return (
    <div className="mt-4 grid grid-cols-3 gap-4 md:flex md:flex-wrap md:gap-8">
      {models.map((m, idx) => {
        const isActive = idx === selected;
        return (
          <button
            key={m.code}
            type="button"
            onClick={() => onSelect(idx)}
            className={cn(
              'relative flex h-13 w-full cursor-pointer items-center gap-2 overflow-hidden border px-1.5 transition-colors md:h-12.5 md:w-75! md:px-3',
              isActive ? 'border-none bg-hev-gradient' : 'border-black bg-white'
            )}
          >
            <CustomImage
              src={m.tabImage}
              alt={m.name}
              className="hidden h-auto w-22.5! shrink-0 md:block"
            />
            <div className="mx-auto flex h-full flex-col items-start justify-between gap-1 py-2 leading-none">
              <CustomImage
                alt={m.name}
                src={isActive ? m.whiteIcon : m.blackIcon}
                className="mx-auto h-auto w-full md:w-35!"
              />
              <CustomImage
                src={isActive ? icons.hevLight : icons.hevDark}
                alt="HEV"
                className="mx-auto h-4 w-auto *:h-4 *:w-auto"
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}

function ReserveButton({
  model,
  texts,
  className = '',
}: {
  model: ComparisonModel;
  texts: Texts;
  className?: string;
}) {
  return (
    <ActionButton
      action="testDrive"
      modalTitle={texts.reserveTestDrive}
      modalButtonText={texts.bookNow}
      extraPayload={{ vehicle: model.name }}
    >
      <ToyotaButton text={texts.reserveTestDrive} className={className} />
    </ActionButton>
  );
}

function VsBadge({ vs }: { vs: string }) {
  return (
    <div
      className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[#003FC7] bg-white text-[22px] font-semibold text-black lg:size-14 lg:text-[30px]"
      dangerouslySetInnerHTML={{ __html: vs }}
    />
  );
}

function StatBox({
  variant,
  label,
  stat,
  labelIcon,
}: {
  variant: Variant;
  label: string;
  stat: Stat;
  labelIcon: string;
}) {
  const isHybrid = variant === 'hybrid';
  return (
    <div
      className={cn(
        'flex w-full flex-col justify-between gap-0.5 px-3 py-2.5 text-white lg:h-30 lg:max-w-62.5 lg:px-4 lg:py-3',
        isHybrid
          ? 'border border-white bg-linear-to-r from-[#4291DA] to-[#062848] backdrop-blur-[1px] lg:from-[#4291DA]/30 lg:to-[#062848]/30'
          : 'border border-white bg-linear-to-r from-[#505150] to-[#020202] backdrop-blur-[2px] lg:from-[#000000]/50 lg:to-[#000000]/30',
        {
          'lg:justify-start lg:gap-3': !stat.delta,
        }
      )}
    >
      <div className="mb-2 flex items-center gap-3 text-[12px] font-light text-white lg:text-[14px] xl:text-[16px]">
        <CustomImage className="h-5 w-auto *:h-5 *:w-auto" src={labelIcon} />
        <span dangerouslySetInnerHTML={{ __html: label }} />
      </div>
      <div
        className={cn(
          'stat-box-content toyota-type text-[28px] leading-none font-semibold',
          {
            'lg:text-[32px]': !stat.delta,
          }
        )}
      >
        {stat.value}{' '}
        <span
          className={cn('text-[13px] font-light', {
            'lg:text-[15px]': !stat.delta,
          })}
          dangerouslySetInnerHTML={{ __html: stat.unit }}
        />
      </div>

      <div
        className={cn(
          'mt-2 inline-flex w-fit items-center gap-1 bg-[#143822] px-1.5 py-0.5 text-[12px] font-light text-[#48d87d] lg:text-[14px]',
          {
            'pointer-events-none! opacity-0!': !stat?.delta,
            'hidden! lg:inline-flex': !stat.delta,
          }
        )}
      >
        <TriangleIcon className="me-1 size-3 fill-[#48d87d]" /> {stat?.delta}
      </div>
    </div>
  );
}

function ComparisonCardView({
  card,
  variant,
  texts,
  icons,
  className = '',
}: {
  card: ComparisonCard;
  variant: Variant;
  texts: Texts;
  icons: Icons;
  className?: string;
}) {
  const isHybrid = variant === 'hybrid';
  return (
    <div
      className={cn('relative flex h-auto flex-col overflow-hidden', className)}
    >
      <div className="relative h-full min-h-1 w-full lg:min-h-90">
        <CustomImage
          src={card.image}
          alt={`${card.title} ${card.subtitle}`}
          className="absolute top-0 left-0 size-full object-cover"
        />
        <div className="absolute top-0 left-0 z-10 h-full w-full! bg-black/20 to-transparent" />
        <div className="absolute top-0 left-0 z-10 h-full w-[60%] bg-linear-to-r from-black/80 to-transparent" />
        <div
          className={cn(
            'absolute top-0 bottom-0 z-20 w-1.25 lg:w-2.5',
            isHybrid ? 'bg-[#1F5DBE]' : 'bg-[#C10E0F]'
          )}
        />

        <div className="relative z-20 flex flex-col px-[4%] py-[4%]">
          <CustomImage
            className="h-4 *:h-4! *:w-auto! lg:h-6 lg:*:h-6!"
            src={isHybrid ? icons.hevLight : icons.gasoline}
            alt={card.badge}
          />
          <div
            className={cn(
              'mt-4 inline-flex h-9.25 border border-white bg-linear-to-r from-[#4291DA]/50 to-[#062848]/50 px-5 py-1.5 text-[16px] font-light text-white opacity-0 backdrop-blur-[3px] lg:hidden lg:opacity-100',
              { 'pointer-events-none! opacity-0!': !card.pill }
            )}
            dangerouslySetInnerHTML={{ __html: card?.pill || '' }}
          />
          <div className="shrink-0">
            <div className="mt-[5%] flex flex-col-reverse lg:flex-col">
              <div
                className="toyota-type text-[40px] leading-none font-semibold tracking-wide text-white lg:text-[55px]"
                dangerouslySetInnerHTML={{ __html: card.title }}
              />
              <div
                className="toyota-type -mb-1.5 text-[18px] font-light tracking-[0.15em] text-white lg:-mt-1.5 lg:mb-0 lg:text-[23px]"
                dangerouslySetInnerHTML={{ __html: card.subtitle || '' }}
              />
            </div>

            <div
              className={cn(
                'mt-4 hidden h-9.25 border border-white bg-linear-to-r from-[#4291DA]/50 to-[#062848]/50 px-5 py-1.5 text-[16px] font-light text-white opacity-0 backdrop-blur-[3px] lg:inline-flex lg:opacity-100',
                { 'pointer-events-none! opacity-0!': !card.pill }
              )}
              dangerouslySetInnerHTML={{ __html: card?.pill || '' }}
            />
          </div>

          <div className="flex-1">
            <div className="right-4 bottom-4 left-4 z-10 mt-6 hidden h-full gap-3 lg:flex">
              <StatBox
                variant={variant}
                label={texts.fuelLabel}
                stat={card.fuel}
                labelIcon={icons.fuel}
              />
              <StatBox
                variant={variant}
                label={texts.powerLabel}
                stat={card.power}
                labelIcon={icons.power}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturesGrid({ features }: { features: FeatureBlock[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-8">
      {features.map(({ image, title, content }) => (
        <div key={title}>
          <div className="relative flex items-center gap-3">
            <CustomImage
              src={image}
              alt={title}
              className="relative z-10 size-12 shrink-0 object-contain lg:size-14"
            />
            <h3
              className="text-[18px] font-medium tracking-wide text-[#1C244B] lg:text-[22px]"
              dangerouslySetInnerHTML={{ __html: title }}
            />
            <div className="absolute bottom-0 left-0 h-0.5 w-full flex-1 bg-[#0063BF] lg:w-[60%]" />
          </div>
          <div
            className="mt-4 text-[14px] font-light text-[#172640] lg:mt-6 lg:text-[16px] [&_li:first-child]:font-semibold [&_ul]:ml-1 [&_ul]:list-disc [&_ul]:space-y-1"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      ))}
    </div>
  );
}

export default function TabbedComparison({
  id,
  texts,
  icons,
  features,
  models,
}: TabbedComparisonProps) {
  const [selected, setSelected] = useState(0);
  const model = models[selected];

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading title={texts.sectionTitle} noPadding />

      <div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <ModelTabs
            selected={selected}
            onSelect={setSelected}
            models={models}
            icons={icons}
          />
          <ReserveButton
            model={model}
            texts={texts}
            className="hidden min-h-11! min-w-full! text-[14px]! font-light lg:mt-4 lg:min-h-12.5! lg:min-w-65! lg:text-[16px]! 2xl:inline-flex"
          />
        </div>

        <div className="mt-6 lg:mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={model.code}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
            >
              {/* Desktop: side-by-side */}
              <div className="hidden items-stretch! gap-4 lg:flex">
                <ComparisonCardView
                  card={model.hybrid}
                  variant="hybrid"
                  texts={texts}
                  icons={icons}
                  className="flex-1"
                />
                <div className="flex items-center">
                  <VsBadge vs={texts.vs} />
                </div>
                <ComparisonCardView
                  card={model.petrol}
                  variant="petrol"
                  texts={texts}
                  icons={icons}
                  className="flex-1"
                />
              </div>

              {/* Mobile: stacked */}
              <div className="flex flex-col gap-4 lg:hidden">
                <div>
                  <ComparisonCardView
                    card={model.hybrid}
                    variant="hybrid"
                    texts={texts}
                    icons={icons}
                  />
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <StatBox
                      variant="hybrid"
                      label={texts.fuelLabel}
                      stat={model.hybrid.fuel}
                      labelIcon={icons.fuel}
                    />
                    <StatBox
                      variant="hybrid"
                      label={texts.powerLabel}
                      stat={model.hybrid.power}
                      labelIcon={icons.power}
                    />
                  </div>
                  {model.hybrid.pill && (
                    <div
                      className="mt-2 bg-linear-to-r from-[#4291DA] to-[#062848] px-3 py-2 text-[13px] font-light text-white"
                      dangerouslySetInnerHTML={{ __html: model.hybrid.pill }}
                    />
                  )}
                </div>
                <div>
                  <ComparisonCardView
                    card={model.petrol}
                    variant="petrol"
                    texts={texts}
                    icons={icons}
                  />
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <StatBox
                      variant="petrol"
                      label={texts.fuelLabel}
                      stat={model.petrol.fuel}
                      labelIcon={icons.fuel}
                    />
                    <StatBox
                      variant="petrol"
                      label={texts.powerLabel}
                      stat={model.petrol.power}
                      labelIcon={icons.power}
                    />
                  </div>
                </div>
                <ReserveButton
                  model={model}
                  texts={texts}
                  className="mt-2 min-h-11! min-w-full! text-[14px]! font-light"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hidden justify-center lg:flex 2xl:hidden">
          <ReserveButton
            model={model}
            texts={texts}
            className="mx-auto mt-8 min-h-11! min-w-full! text-[14px]! font-light lg:min-h-12! lg:min-w-65! lg:text-[16px]!"
          />
        </div>

        <FeaturesGrid features={features} />
      </div>
    </section>
  );
}
