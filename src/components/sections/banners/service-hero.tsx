import BannerTextsContainer from '@/components/sections/banners/components/banner-texts-container';
import StandardMobileStyle from '@/components/sections/banners/components/standard-mobile-style';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import LineContent from '@/components/general/LineContent';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import ActionButton from '@/components/sections/components/action-button';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { SM_BREAKPOINT } from '@/lib/configs';
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';

/** Bulleted in-page link sitting between the title and the CTA pair. */
type Highlight = { label: string; anchor: string };

export type ServiceHeroProps = SectionBaseProps &
  BannerOverlayProps & {
    title: string;
    description: string;
    image: string;
    mobileImage: string;
    imageAlt: string;
    highlights: Highlight[];
    primaryCta: CtaData;
    secondaryCta: CtaData;
    /** Toyota Service Care seal — bottom-right, above the social rail, desktop only. */
    badgeImage: string;
    badgeAlt: string;
  };

function Highlights({
  items,
  className,
}: {
  items: Highlight[];
  className: string;
}) {
  return (
    // the base-layer `ul` margin (ms-2 lg:ms-5) is the indent the design shows
    <ul
      className={`pointer-events-auto flex list-none flex-wrap items-center ${className}`}
    >
      {items.map(item => (
        <li
          key={`${item.anchor}-${item.label}`}
          className="group flex items-center gap-2 lg:gap-3.5"
        >
          <span
            aria-hidden="true"
            className="size-[5px] shrink-0 rounded-full bg-white transition-colors duration-300 group-hover:bg-primary lg:size-2"
          />
          <ActionButton
            action="url"
            url={item.anchor}
            className="text-[14px] leading-none font-light text-white uppercase underline decoration-dotted underline-offset-[3px] transition-colors duration-300 group-hover:text-primary lg:text-[19px] 2xl:text-[22.39px]"
          >
            <span dangerouslySetInnerHTML={{ __html: item.label }} />
          </ActionButton>
        </li>
      ))}
    </ul>
  );
}

/**
 * Service-page hero: the eyebrow description hung off the full-bleed connector
 * rule, an oversized light title, a row of bulleted in-page links and a
 * primary + outline CTA pair, with the Service Care seal above the social rail.
 *
 * The page supplies the scrim via `overlays` — see BannerOverlayProps.
 */
export default function ServiceHero({
  id,
  title,
  description,
  image,
  mobileImage,
  imageAlt,
  highlights,
  primaryCta,
  secondaryCta,
  badgeImage,
  badgeAlt,
  overlays,
}: ServiceHeroProps) {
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

          {/* Mobile — shared banner style for the title only; the highlights sit
              between it and the description, so the description is rendered here */}
          <StandardMobileStyle
            className="[&_.mobile-title]:font-light!"
            title={title}
          />
          <div className="sm:hidden">
            <Highlights
              items={highlights}
              className="mt-5 gap-x-5 gap-y-2 px-6"
            />

            <div
              dangerouslySetInnerHTML={{ __html: description }}
              className="mt-4 px-6 text-[14px] font-light text-white"
            />

            <div
              role="region"
              aria-label="banner actions"
              className="pointer-events-auto mt-[7%] flex flex-col-reverse items-center gap-3 px-6"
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
          </div>

          {/* Desktop — below lg the banner is only 360–575px tall, so the top
              offset is a %-of-width (it tracks the 16:9 height) to keep the
              CTAs in frame */}
          <div className="hidden h-full w-full flex-col sm:mt-[14%] sm:flex md:mt-[15%] lg:mt-35 xl:mt-[222px]">
            {/* the eyebrow rule bleeds to the viewport edge, so it stays outside the padded block */}
            <LineContent>
              <div
                dangerouslySetInnerHTML={{ __html: description }}
                className="max-w-125 -translate-y-2.5 text-[14px] font-light text-white lg:-translate-y-3.5 lg:text-[16px] xl:text-[18px]"
              />
            </LineContent>

            <div className="packed-banner">
              {/* The cap forces the two-line break the design sets. It is
                  absolute, not a %, because the threshold scales with the font
                  size, not the container: each value clears the longest first
                  line (ru 875 / en 956 at 78px) and stays under the full string
                  (1489 / 1442), so both locales break in two at every width.
                  The description above rides 10–14px up on a transform, hence
                  the negative margin — it still leaves a real ~6px gap. */}
              <h1
                dangerouslySetInnerHTML={{ __html: title }}
                className="-mt-1 max-w-150 text-[40px] leading-none font-light text-white uppercase lg:max-w-225 lg:text-[58px] 2xl:max-w-300 2xl:text-[78px]"
              />

              <Highlights
                items={highlights}
                className="mt-6 gap-x-8 gap-y-3 lg:mt-10 lg:gap-x-12"
              />

              <div
                role="region"
                aria-label="banner actions"
                className="pointer-events-auto mt-6 flex gap-5 lg:mt-15"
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

          {/* Service Care seal — right-aligned with the social rail below it */}
          <div className="absolute inset-x-0 bottom-19 hidden sm:block">
            <div className="packed-banner flex justify-end">
              <CustomImage
                src={badgeImage}
                alt={badgeAlt}
                className="aspect-281/368 w-18 shrink-0 lg:w-23 2xl:w-27.5"
              />
            </div>
          </div>
        </div>
      </BannerTextsContainer>
    </BannerWrapper>
  );
}
