import BannerTextsContainer from '@/components/sections/banners/components/banner-texts-container';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import StandardMobileStyle from '@/components/sections/banners/components/standard-mobile-style';
import LineContent from '@/components/general/LineContent';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { SM_BREAKPOINT } from '@/lib/configs';
import { cn } from '@/lib/utils';
import { Poiret_One } from 'next/font/google';
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';

const poiret = Poiret_One({ subsets: ['latin'], weight: '400' });

export type NationalHeroProps = SectionBaseProps &
  BannerOverlayProps & {
    title: string;
    /** Optional light eyebrow word sitting directly above the title — always on mobile, on desktop only in the `centered` variant. */
    subtitle?: string;
    description: string;
    image: string;
    mobileImage: string;
    imageAlt: string;
    cta: CtaData;
    /**
     * Desktop treatment. `centered` is the default title-first block. `line-led`
     * leads with the description hung off the full-bleed connector line and drops
     * the title below it — the history/about design.
     */
    variant?: 'centered' | 'line-led';
  };

export default function NationalHero({
  id,
  title,
  subtitle,
  description,
  image,
  mobileImage,
  imageAlt,
  cta,
  variant = 'centered',
  overlays,
}: NationalHeroProps) {
  const ctaButton = (
    <CtaButton cta={cta}>
      <ToyotaButton
        squeeze
        text={cta.text ?? ''}
        className="pointer-events-auto"
      />
    </CtaButton>
  );

  return (
    <BannerWrapper socialMedia id={id}>
      <CustomImage
        priority
        src={image}
        alt={imageAlt}
        fetchPriority="high"
        mobileSrc={mobileImage}
        breakPoint={SM_BREAKPOINT}
        className="absolute top-0 left-0 size-full"
      />

      <BannerTextsContainer>
        <div className="absolute z-10 size-full">
          {overlays}

          <StandardMobileStyle
            title={title}
            subtitle={subtitle}
            description={description}
            /* Match the desktop `line-led` treatment — the shared mobile style
               titles at semibold, which this variant wants thin. */
            className={cn(
              variant === 'line-led' && '[&_.mobile-title]:font-light!'
            )}
            cta={{
              text: cta.text ?? '',
              url: cta.action === 'url' ? (cta.url ?? '#') : '#',
            }}
          />

          {variant === 'line-led' ? (
            /* Desktop — the description leads, hung off the full-bleed connector
               line, with the title and CTA aligned to the container below it. */
            <div className="hidden h-full w-full flex-col sm:mt-[110px] sm:flex lg:mt-35 xl:mt-[222px]">
              <LineContent>
                <div
                  className="max-w-125 -translate-y-2.5 text-[14px]! font-light text-white lg:-translate-y-3.5 lg:text-[16px]! xl:max-w-110 xl:text-[18px]!"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              </LineContent>

              <div className="packed-banner">
                <h1
                  className="mt-[1.5%] text-[42px] leading-[110%] font-light text-white uppercase lg:text-[56px] 2xl:text-[78px]"
                  dangerouslySetInnerHTML={{ __html: title }}
                />
                <div className="mt-[4%] [&_button]:font-light!">
                  {ctaButton}
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden h-full flex-col justify-center sm:flex">
              <div className="standard-padding container">
                {subtitle && (
                  <div
                    className={cn(
                      '-mb-2 text-[26px]! text-white lg:text-[34px]! xl:-mb-4 2xl:text-[48px]!',
                      poiret.className
                    )}
                    dangerouslySetInnerHTML={{ __html: subtitle }}
                  />
                )}
                <h1
                  className="max-w-[60%] text-[48px] leading-[95%] font-bold text-white uppercase lg:text-[64px] 2xl:text-[91px]"
                  dangerouslySetInnerHTML={{ __html: title }}
                />
                <div
                  className="mt-6 max-w-125 text-base font-light text-white xl:max-w-[750px] xl:text-lg"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
                <div className="mt-10">{ctaButton}</div>
              </div>
            </div>
          )}
        </div>
      </BannerTextsContainer>
    </BannerWrapper>
  );
}
