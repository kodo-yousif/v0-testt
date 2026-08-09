'use client';

import BannerTextsContainer from '@/components/sections/banners/components/banner-texts-container';
import StandardMobileStyle from '@/components/sections/banners/components/standard-mobile-style';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import CustomImage from '@/components/general/custom-image';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import ToyotaButton from '@/components/general/toyota-button';
import { Poiret_One } from 'next/font/google';
import { useCarModels } from '@/contexts/cms-data-context';
import { useSearchParams } from 'next/navigation';
import { MODEL_QUERY_PARAM_KEY } from '@/store/static-variables';
import { SM_BREAKPOINT } from '@/lib/configs';
import { cn } from '@/lib/utils';
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';

const poiret = Poiret_One({ subsets: ['latin'], weight: '400' });

export type ModelsHeroProps = SectionBaseProps &
  BannerOverlayProps & {
    cta: CtaData;
  };

export default function ModelsHero({ id, cta, overlays }: ModelsHeroProps) {
  const { models } = useCarModels();
  const searchParams = useSearchParams();
  const selectedCarId = searchParams.get(MODEL_QUERY_PARAM_KEY) || '';

  if (!models || models.length === 0) return null;

  const selectedCar =
    models.find(model => `${model.id}` === selectedCarId) || models[0];
  const heroImage = selectedCar?.heroImage || [];
  const title = selectedCar?.headline || '';
  const description = selectedCar?.description || '';
  const subtitle = selectedCar?.isNew ? 'new' : '';

  return (
    <BannerWrapper socialMedia id={id}>
      <CustomImage
        priority
        fetchPriority="high"
        alt="showcase background"
        breakPoint={SM_BREAKPOINT}
        src={heroImage?.[0]?.Url || ''}
        mobileSrc={
          heroImage?.length > 1
            ? heroImage?.[1]?.Url || ''
            : heroImage?.[0]?.Url || ''
        }
        className="absolute top-0 left-0 size-full object-cover object-bottom"
      />
      <BannerTextsContainer>
        <div className="absolute z-10 size-full">
          {overlays}

          <StandardMobileStyle
            title={title}
            subtitle={subtitle}
            description={description}
            cta={{ text: cta.text ?? '', url: cta.url ?? '#' }}
          />

          {/* Desktop */}
          <div className="hidden h-full w-full origin-bottom-left flex-col justify-end pb-[8%] sm:flex">
            <div className="packed-banner">
              {subtitle && (
                <div
                  className={cn(
                    '-mb-2 text-[25px]! text-white xl:-mb-4 xl:text-[51px]!',
                    poiret.className
                  )}
                  dangerouslySetInnerHTML={{ __html: subtitle }}
                />
              )}
              {title && (
                <h2
                  className="mb-3 text-[30px] leading-[90%] font-bold text-white uppercase xl:mb-8 xl:text-[91px]"
                  dangerouslySetInnerHTML={{ __html: title }}
                />
              )}
              {description && (
                <div
                  className="mb-4 max-w-125 text-[14px]! font-light! text-white lg:mb-10 lg:text-[16px]! xl:text-[18px]!"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              )}
              <CtaButton cta={cta}>
                <ToyotaButton
                  text={cta.text ?? ''}
                  className="pointer-events-auto w-[250px]! text-[16px]! font-light"
                />
              </CtaButton>
            </div>
          </div>
        </div>
      </BannerTextsContainer>
    </BannerWrapper>
  );
}
