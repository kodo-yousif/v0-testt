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
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';

export type DualCtaHeroProps = SectionBaseProps &
  BannerOverlayProps & {
    /** Lighter first part of the heading. */
    title: string;
    /** Bold tail of the heading — inline with the title on mobile, its own oversized line on desktop. */
    titleAccent: string;
    /** Eyebrow line — above the title on desktop, below it on mobile. */
    subtitle: string;
    image: string;
    mobileImage: string;
    imageAlt: string;
    primaryCta: CtaData;
    secondaryCta: CtaData;
  };

export default function DualCtaHero({
  id,
  title,
  titleAccent,
  subtitle,
  image,
  mobileImage,
  imageAlt,
  primaryCta,
  secondaryCta,
  overlays,
}: DualCtaHeroProps) {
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

          {/* Mobile — shared banner style; the accent rides inline with the title instead of dropping to its own line */}
          <StandardMobileStyle
            className="pt-[45%] [&_.mobile-title]:font-light!"
            title={`${title} <b class="font-bold">${titleAccent}</b>`}
            description={subtitle}
          />
          <div
            role="region"
            aria-label="banner actions"
            className="pointer-events-auto mt-[7%] flex flex-col-reverse items-center gap-3 px-6 sm:hidden"
          >
            <CtaButton cta={primaryCta}>
              <ToyotaButton
                text={primaryCta.text ?? ''}
                className="text-[16px]! font-light!"
              />
            </CtaButton>
            <CtaButton cta={secondaryCta}>
              <ToyotaButton
                variant="outline"
                text={secondaryCta.text ?? ''}
                className="border-white text-[16px]! font-light! text-white"
              />
            </CtaButton>
          </div>

          {/* Desktop — the banner is aspect-video here, so a %-of-width offset holds the block at the
              same height in the frame at every width; floored so it clears the header on small laptops */}
          <div className="hidden flex-col pt-[max(12.5%,8rem)] sm:flex">
            {/* the eyebrow rule bleeds to the viewport edge on wide screens, so it stays outside the padded block */}
            <LineContent>
              <div
                dangerouslySetInnerHTML={{ __html: subtitle }}
                className="max-w-125 -translate-y-2.5 text-[14px] font-light text-white lg:-translate-y-3.5 lg:text-[16px] xl:max-w-187.5 xl:text-[18px]"
              />
            </LineContent>

            <div className="packed-banner">
              <h1 className="text-[28px] leading-[115%] text-white uppercase lg:text-[36px] 2xl:text-[48px]">
                <span
                  className="font-light"
                  dangerouslySetInnerHTML={{ __html: title }}
                />{' '}
                <span
                  className="block text-[46px] leading-[95%] font-bold lg:text-[60px] 2xl:text-[80px]"
                  dangerouslySetInnerHTML={{ __html: titleAccent }}
                />
              </h1>
            </div>

            <div
              role="region"
              aria-label="banner actions"
              className="packed-banner pointer-events-auto mt-8 flex gap-5 lg:mt-10"
            >
              <CtaButton cta={primaryCta}>
                <ToyotaButton
                  squeeze
                  text={primaryCta.text ?? ''}
                  className="font-light!"
                />
              </CtaButton>
              <CtaButton cta={secondaryCta}>
                <ToyotaButton
                  squeeze
                  variant="outline"
                  text={secondaryCta.text ?? ''}
                  className="border-white font-light! text-white md:border-white"
                />
              </CtaButton>
            </div>
          </div>
        </div>
      </BannerTextsContainer>
    </BannerWrapper>
  );
}
