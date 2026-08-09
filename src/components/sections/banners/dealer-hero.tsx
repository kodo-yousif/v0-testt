import BannerTextsContainer from '@/components/sections/banners/components/banner-texts-container';
import StandardMobileStyle from '@/components/sections/banners/components/standard-mobile-style';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import LineContent from '@/components/general/LineContent';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { SM_BREAKPOINT } from '@/lib/configs';
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';

export type DealerHeroProps = SectionBaseProps &
  BannerOverlayProps & {
    /** Dealer name — the page's h1, set oversized and light on one line. */
    title: string;
    /** Eyebrow line riding the full-bleed rule above the title. */
    subtitle: string;
    image: string;
    mobileImage: string;
    imageAlt: string;
    cta: CtaData;
  };

/**
 * Hero for a single dealer page: the dealer name in oversized light type under a
 * full-bleed rule carrying the eyebrow line, one CTA, and the social rail.
 * The page supplies the scrim via `overlays` — see BannerOverlayProps.
 */
export default function DealerHero({
  id,
  title,
  subtitle,
  image,
  mobileImage,
  imageAlt,
  cta,
  overlays,
}: DealerHeroProps) {
  return (
    <BannerWrapper socialMedia id={id}>
      <CustomImage
        priority
        src={image}
        alt={imageAlt}
        mobileSrc={mobileImage}
        fetchPriority="high"
        breakPoint={SM_BREAKPOINT}
        className="absolute top-0 left-0 size-full"
      />

      <BannerTextsContainer>
        <div className="absolute z-10 size-full">
          {overlays}

          {/* Mobile — shared banner style, with the dealer name set light like the design */}
          <StandardMobileStyle
            className="[&_.mobile-title]:font-light!"
            title={title}
            description={subtitle}
          />
          <div
            role="region"
            aria-label="banner actions"
            className="pointer-events-auto mt-[7%] flex justify-center sm:hidden"
          >
            <CtaButton cta={cta}>
              <ToyotaButton
                text={cta.text ?? ''}
                className="text-[16px]! font-light!"
              />
            </CtaButton>
          </div>

          {/* Desktop */}
          <div className="hidden h-full w-full flex-col sm:mt-[110px] sm:flex lg:mt-35 xl:mt-[222px]">
            {/* the rule bleeds to the viewport edge, so it stays outside the padded block */}
            <LineContent>
              <div
                dangerouslySetInnerHTML={{ __html: subtitle }}
                className="max-w-80 -translate-y-2.5 text-[14px] font-light text-white lg:max-w-95 lg:-translate-y-3.5 lg:text-[16px] xl:max-w-105 xl:text-[18px]"
              />
            </LineContent>

            <div className="packed-banner">
              <h1
                className="mt-6 text-[40px] leading-[105%] font-light text-white uppercase lg:mt-8 lg:text-[58px] 2xl:text-[80px]"
                dangerouslySetInnerHTML={{ __html: title }}
              />

              <div className="mt-8 lg:mt-10">
                <CtaButton cta={cta}>
                  <ToyotaButton
                    squeeze
                    text={cta.text ?? ''}
                    className="pointer-events-auto font-light!"
                  />
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      </BannerTextsContainer>
    </BannerWrapper>
  );
}
