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

export type HeroBannerProps = SectionBaseProps &
  BannerOverlayProps & {
    title: string;
    subtitle: string;
    image: string;
    mobileImage: string;
    cta?: CtaData;
  };

export default function HeroBanner({
  id,
  title,
  subtitle,
  image,
  mobileImage,
  cta,
  overlays,
}: HeroBannerProps) {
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

          <StandardMobileStyle title={title} subtitle={subtitle} />
          {cta && (
            <div className="pointer-events-auto mt-[7%] flex justify-center sm:hidden [&_button]:text-[16px]! [&_button]:font-light!">
              <CtaButton cta={cta}>
                <ToyotaButton text={cta.text ?? ''} />
              </CtaButton>
            </div>
          )}

          {/* Desktop */}
          <div className="mt-[40%] hidden h-full w-full flex-col sm:mt-[110px] sm:flex lg:mt-35 xl:mt-[222px]">
            <LineContent>
              <div
                className="max-w-125 -translate-y-2.5 text-[14px]! font-light text-white sm:block lg:-translate-y-3.5 lg:text-[16px]! xl:max-w-[750px] xl:text-[18px]! 2xl:-translate-y-3.5"
                dangerouslySetInnerHTML={{ __html: subtitle }}
              />
            </LineContent>

            <div className="packed-banner">
              <h2
                className="text-[30px] leading-7 font-semibold text-white uppercase lg:text-[45px] lg:leading-13 lg:font-normal 2xl:mt-[0.5%] 2xl:text-[62px] 2xl:leading-17 [&_.extra-title]:mt-[3%]! [&_.extra-title]:hidden [&_.extra-title]:text-[60px] [&_.extra-title]:font-bold sm:[&_.extra-title]:block lg:[&_.extra-title]:text-[70px] [&_.extra-title]:xl:mt-[1.5%]! 2xl:[&_.extra-title]:text-[100px]"
                dangerouslySetInnerHTML={{ __html: title }}
              />
              {cta && (
                <CtaButton cta={cta}>
                  <ToyotaButton
                    text={cta.text ?? ''}
                    className="pointer-events-auto mt-[4%] w-[250px]! origin-top-left scale-80 text-[16px]! font-light lg:mt-[5%] lg:scale-100 lg:font-normal 2xl:lg:mt-[4%]"
                  />
                </CtaButton>
              )}
            </div>
          </div>
        </div>
      </BannerTextsContainer>
    </BannerWrapper>
  );
}
