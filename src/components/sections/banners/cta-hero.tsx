import BannerTextsContainer from '@/components/sections/banners/components/banner-texts-container';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import LineContent from '@/components/general/LineContent';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { SM_BREAKPOINT } from '@/lib/configs';
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';

export type CtaHeroProps = SectionBaseProps &
  BannerOverlayProps & {
    title: string;
    subtitle: string;
    image: string;
    mobileImage: string;
    cta: CtaData;
  };

export default function CtaHero({
  id,
  title,
  subtitle,
  image,
  mobileImage,
  cta,
  overlays,
}: CtaHeroProps) {
  return (
    <BannerWrapper socialMedia id={id}>
      <CustomImage
        priority
        src={image}
        mobileSrc={mobileImage}
        fetchPriority="high"
        alt="showcase background"
        breakPoint={SM_BREAKPOINT}
        className="absolute top-0 left-0 size-full object-cover object-bottom"
      />
      <BannerTextsContainer>
        <div className="absolute z-10 size-full">
          {overlays}

          {/* Mobile */}
          <div className="pt-[40%] sm:hidden [&_.extra-title]:hidden!">
            <LineContent className="mt-3 w-full ps-6 [&_.before]:hidden">
              <h2
                className="mobile-title max-w-[90%] -translate-y-5 text-[36px] leading-9 font-semibold text-white uppercase"
                dangerouslySetInnerHTML={{ __html: title }}
              />
            </LineContent>
            <div
              className="mx-auto mt-1 w-full px-6 text-[14px]! font-light! text-white"
              dangerouslySetInnerHTML={{ __html: subtitle }}
            />
            <div
              role="region"
              aria-label="banner actions"
              className="sm:[&_button]: pointer-events-auto mt-[7%] flex justify-center font-normal sm:mt-[7%] sm:justify-start lg:mt-[7%] [&_button]:text-[16px]! [&_button]:font-light!"
            >
              <CtaButton cta={cta}>
                <ToyotaButton text={cta.text ?? ''} />
              </CtaButton>
            </div>
          </div>

          {/* Desktop */}
          <div className="mt-[40%] hidden h-full w-full flex-col sm:mt-[110px] sm:flex lg:mt-35 xl:mt-[222px]">
            <LineContent>
              <div
                dangerouslySetInnerHTML={{ __html: subtitle }}
                className="max-w-125 -translate-y-2.5 text-[14px]! font-light text-white sm:block lg:-translate-y-3.5 lg:text-[16px]! xl:max-w-[750px] xl:text-[18px]! 2xl:max-w-[28%] 2xl:-translate-y-3.5"
              />
            </LineContent>

            <div className="packed-banner">
              <h2
                className="[&_.extra-title]:mt-[0.5%] [&_.extra-title]:hidden [&_.extra-title]:text-[50px] [&_.extra-title]:leading-7 [&_.extra-title]:font-bold [&_.extra-title]:text-white [&_.extra-title]:sm:block [&_.extra-title]:lg:text-[60px] [&_.extra-title]:lg:leading-13 [&_.extra-title]:2xl:text-[90px] [&_.extra-title]:2xl:leading-17 [&_p]:mt-[0.5%] [&_p]:text-[23px] [&_p]:leading-7 [&_p]:font-semibold [&_p]:text-white [&_p]:uppercase [&_p]:lg:text-[35px] [&_p]:lg:leading-13 [&_p]:2xl:text-[47px] [&_p]:2xl:leading-17"
                dangerouslySetInnerHTML={{ __html: title }}
              />

              <CtaButton cta={cta}>
                <ToyotaButton
                  text={cta.text ?? ''}
                  className="pointer-events-auto mt-[4%] w-[250px]! origin-top-left scale-80 text-[16px]! font-light lg:mt-[5%] lg:scale-100 lg:font-normal 2xl:lg:mt-[4%]"
                />
              </CtaButton>
            </div>
          </div>
        </div>
      </BannerTextsContainer>
    </BannerWrapper>
  );
}
