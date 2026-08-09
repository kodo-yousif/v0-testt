'use client';

import ToyotaButton from '@/components/general/toyota-button';
import BannerCarousel from '@/components/general/banner-carousel';
import { EmblaOptionsType } from 'embla-carousel';
import ActiveSlider from '@/components/progress-bar/active-slider';
import { cn } from '@/lib/utils';
import ModelDesktopImageSlide from './model-desktop-image-slide';
import CustomImage from '@/components/general/custom-image';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { KatashikiVariant, VehicleModel } from '@/lib/cms/types';
import ActionButton from '@/components/sections/components/action-button';
import PreloadImages from '@/components/general/preload-images';

const OPTIONS: EmblaOptionsType = {
  loop: false,
  duration: 50,
  align: 'center',
};

export type Props = {
  id: string;
  carData: VehicleModel;
  variants: KatashikiVariant[];
};

export default function DesktopModelInfo({ id, carData, variants }: Props) {
  const carouselId = id + '-model-image';

  const t = useTranslations('General');
  const ts = useTranslations('Static');
  const tf = useTranslations('Forms');

  const locale = useLocale();

  const [selectedVariant, setSelectedVariant] = useState(0);

  useEffect(() => {
    setSelectedVariant(0);
  }, [carData, variants]);

  const vehicle = `${carData?.tagline} - ${variants[selectedVariant]?.displayName}`;

  return (
    <div className="mt-7 hidden md:block">
      <div className="flex items-stretch gap-5 xl:gap-20">
        <div className="flex-[38%] pb-10">
          <h2
            className="text-[40px] leading-10 font-light uppercase 2xl:text-[68px] 2xl:leading-16"
            dangerouslySetInnerHTML={{ __html: carData.tagline }}
          />

          <div className="mt-10 flex flex-col items-stretch gap-8 lg:max-w-[85%] 2xl:max-w-[78%]">
            {Array.from(
              { length: Math.max(5, (variants || []).length) },
              (_, i) => i
            ).map((variantNumber: number) => (
              <ToyotaButton
                noHoverStyle
                key={`${variantNumber}-${variants[variantNumber]?.id || ''}`}
                variant="outline"
                onClick={() => setSelectedVariant(variantNumber)}
                disableAnimation={variantNumber === selectedVariant}
                className={cn(
                  'toyota-book-hover min-w-0! border-black/50! font-light text-black/50 transition-none! *:text-[20px] hover:border-primary! hover:text-black! lg:*:text-[26px]',
                  {
                    'hover:font-semibold!': locale !== 'ru',
                    '*:font-semibold!':
                      variantNumber === selectedVariant && locale !== 'ru',
                    'toyota-book border-primary! text-black!':
                      variantNumber === selectedVariant,

                    'pointer-events-none opacity-0': !variants[variantNumber],
                  }
                )}
                text={variants[variantNumber]?.displayName || ''}
              />
            ))}
          </div>
        </div>
        <div className="relative aspect-900/400! flex-[62%]">
          <CustomImage
            StaticIImage
            src="/general-use/hev.avif"
            className={cn('absolute top-0 right-0 z-20 hidden h-12.5 w-37.5', {
              block: variants[selectedVariant]?.fuel === 'Hybrid',
            })}
          />
          <PreloadImages
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            images={
              variants[selectedVariant]
                ? variants[selectedVariant]?.showcaseImages || []
                : []
            }
          />
          <div className="absolute flex h-full w-full flex-col overflow-x-hidden">
            {!variants[selectedVariant]?.showcaseImages && (
              <CustomImage
                alt="temp image"
                className="mx-auto w-full px-3! opacity-0"
              />
            )}
            {!!variants[selectedVariant]?.showcaseImages && (
              <>
                <BannerCarousel
                  fade
                  opts={OPTIONS}
                  id={carouselId}
                  autoplay={false}
                  items={
                    variants[selectedVariant]
                      ? variants[selectedVariant]?.showcaseImages || []
                      : []
                  }
                  Render={ModelDesktopImageSlide}
                />
                {variants[selectedVariant]?.showcaseImages?.length > 1 && (
                  <div className="shrink-0">
                    <ActiveSlider
                      id={carouselId}
                      disableEdges={false}
                      key={variants[selectedVariant]?.showcaseImages?.length}
                      className="mt-1! gap-3! [&_.next-button]:absolute [&_.next-button]:top-1/2 [&_.next-button]:right-0 [&_.prev-button]:absolute [&_.prev-button]:top-1/2 [&_.prev-button]:left-0 [&_.prev-button]:border-none! [&_.prev-button]:bg-[#5d5d5d]/10!"
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-5 xl:gap-20">
        <div className="flex-[38%]">
          <div
            className="paragraph"
            dangerouslySetInnerHTML={{
              __html: variants[selectedVariant]?.description || '',
            }}
          />
        </div>
        <div className="flex-[62%]">
          <div className="flex justify-between gap-2">
            {[
              [
                ts('Transmission'),
                `<span>${variants[selectedVariant]?.transmission || ''}</span>`,
              ],
              [
                ts('Tank Cap'),
                `<span>${variants[selectedVariant]?.tankCap || ''}</span>`,
              ],
              [
                ts('Engine'),
                `<span>${variants[selectedVariant]?.engine || ''}</span>`,
              ],
            ].map(([featureTitle, featureValue], idx) => (
              <div className="flex-1 shrink-0" key={idx}>
                <div
                  className="text-[14px] font-light text-black/50"
                  dangerouslySetInnerHTML={{ __html: featureTitle }}
                />
                <div
                  className="text-[15px] font-light text-black [&_span]:text-[40px] [&_span]:text-primary"
                  dangerouslySetInnerHTML={{
                    __html: featureValue,
                  }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between gap-2">
            <ActionButton action="testDrive" extraPayload={{ vehicle }}>
              <ToyotaButton
                variant="outline"
                text={t('text drive')}
                disabled={!variants[selectedVariant]?.isAvailableForTestDrive}
                className="w-full! min-w-auto! flex-1 shrink-0 border-primary text-[14px] disabled:opacity-20!"
              />
            </ActionButton>
            <ActionButton
              action="contactUs"
              modalButtonText={tf('Contact Us')}
              modalTitle={tf('Receive a Call')}
              extraPayload={{ vehicle }}
            >
              <ToyotaButton
                variant="outline"
                text={t('receive a call')}
                className="w-full! min-w-auto! flex-1 shrink-0 border-primary text-[14px]"
              />
            </ActionButton>
            <ActionButton
              action="consultation"
              modalButtonText={tf('Submit')}
              modalTitle={tf('Get Consultation')}
              extraPayload={{ vehicle }}
            >
              <ToyotaButton
                variant="outline"
                text={t('more about')}
                className="w-full! min-w-auto! flex-1 shrink-0 border-primary text-[14px]"
              />
            </ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}
