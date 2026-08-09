'use client';

import ToyotaButton from '@/components/general/toyota-button';
import BannerCarousel from '@/components/general/banner-carousel';
import { EmblaOptionsType } from 'embla-carousel';
import ActiveSlider from '@/components/progress-bar/active-slider';
import ModelImageSlide from './model-image-slide';
import CustomImage from '@/components/general/custom-image';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { KatashikiVariant, VehicleModel } from '@/lib/cms/types';
import { cn } from '@/lib/utils';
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

export default function MobileModelInfo({ id, carData, variants }: Props) {
  const carouselId = id + '-mobile-model-image';

  const t = useTranslations('General');
  const ts = useTranslations('Static');

  const [selectedVariant, setSelectedVariant] = useState(0);

  useEffect(() => {
    setSelectedVariant(0);
  }, [carData, variants]);

  const vehicle = `${carData?.tagline} - ${variants[selectedVariant]?.displayName}`;

  return (
    <div className="md:hidden">
      <div className="flex items-start justify-between">
        <h2
          className="text-[36px] font-light uppercase"
          dangerouslySetInnerHTML={{ __html: carData.tagline }}
        />
        <CustomImage
          StaticIImage
          src="/general-use/hev.avif"
          className={cn('hidden h-8.5 w-25 shrink-0 translate-y-2', {
            block: variants[selectedVariant]?.fuel === 'Hybrid',
          })}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-3">
        {variants.map((variant, idx) => (
          <ToyotaButton
            noHoverStyle
            disableAnimation
            key={variant.id}
            text={variant.displayName}
            className="min-w-auto! font-light"
            onClick={() => setSelectedVariant(idx)}
            variant={idx === selectedVariant ? 'primary' : 'outline'}
          />
        ))}
      </div>

      <div className="relative mt-5 w-full overflow-x-hidden">
        <div className="relative aspect-900/800 overflow-x-hidden">
          <PreloadImages
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            images={
              variants[selectedVariant]
                ? variants[selectedVariant]?.showcaseImages || []
                : []
            }
          />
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
            Render={ModelImageSlide}
          />
        </div>
        {variants[selectedVariant]?.showcaseImages?.length > 1 && (
          <ActiveSlider
            id={carouselId}
            className="mt-1! [&_.next-button]:ml-2! [&_.prev-button]:mr-2!"
          />
        )}
      </div>

      <div className="mt-9 flex gap-2">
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
              className="text-[15px] font-light text-black [&_span]:text-[30px] [&_span]:text-primary"
              dangerouslySetInnerHTML={{
                __html: featureValue,
              }}
            />
          </div>
        ))}
      </div>

      <p
        className="paragraph mt-6"
        dangerouslySetInnerHTML={{
          __html: variants[selectedVariant]?.description || '',
        }}
      />

      <div className="mt-10 grid grid-cols-1 items-center gap-5 text-center [&_button]:mx-auto [&_button]:w-min [&_button]:text-[14px]! [&_button]:font-light">
        <ActionButton action="testDrive" extraPayload={{ vehicle }}>
          <ToyotaButton
            noHoverStyle
            disableAnimation
            variant="outline"
            text={t('text drive')}
            className="border-primary disabled:opacity-20!"
            disabled={!variants[selectedVariant]?.isAvailableForTestDrive}
          />
        </ActionButton>

        <ActionButton action="contactUs" extraPayload={{ vehicle }}>
          <ToyotaButton
            noHoverStyle
            disableAnimation
            variant="outline"
            text={t('receive a call')}
            className="border-primary"
          />
        </ActionButton>

        <ActionButton action="consultation" extraPayload={{ vehicle }}>
          <ToyotaButton
            noHoverStyle
            disableAnimation
            variant="outline"
            text={t('more about')}
            className="border-primary"
          />
        </ActionButton>
      </div>
    </div>
  );
}
