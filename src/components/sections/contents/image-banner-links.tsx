import { ContactFooterSection } from '@/components/general/contact-footer';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';

type VacancyLink = {
  url: string;
  text: string;
};

export type ImageBannerLinksProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  linkedIn: VacancyLink;
  hh: VacancyLink;
};

export default function ImageBannerLinks({
  id,
  title,
  description,
  image,
  mobileImage,
  linkedIn,
  hh,
}: ImageBannerLinksProps) {
  return (
    <ContactFooterSection id={id}>
      <div className="absolute top-0 right-0 h-[7px] w-1/2 bg-primary md:h-[9.25px]" />

      <div className="absolute top-0 -z-10 h-1/2 w-full bg-linear-to-b from-black/60 to-transparent" />

      <div className="[&_.desc]:text-white! [&_.title]:text-white!">
        <CustomImage
          src={image}
          mobileSrc={mobileImage}
          className="absolute top-0 left-0 -z-20 size-full bg-slate-200"
        />

        <div className="standard-padding container pt-15 pb-[25vw] md:pt-[35px] xl:pt-20">
          <h2
            className="title toyota-book text-center text-[24px] text-[#353535] uppercase lg:text-[50px] [&_b]:font-bold! [&_strong]:font-bold!"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          <div
            className="desc mt-[19px] text-center text-sm font-light text-[#585858] md:mt-[10px] md:text-lg lg:mt-[30px] lg:text-[22px]! [&_b]:font-bold! [&_strong]:font-bold!"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          <div className="mx-auto mt-5 flex w-full flex-col-reverse items-center justify-center gap-[18.5px] md:mt-[2vw] md:flex-row md:items-center xl:mt-[4vw]">
            <CtaButton cta={{ action: 'url', url: linkedIn.url }}>
              <ToyotaButton
                type="button"
                ariaLabel="LinkedIn page"
                className="text-[15px] [&_.btn-bg]:bg-[linear-gradient(to_right,#009BC5,#004DC0)]!"
              >
                <span className="flex items-center gap-2">
                  <span dangerouslySetInnerHTML={{ __html: linkedIn.text }} />
                  <CustomImage
                    StaticIImage
                    className="size-[23px]"
                    src="/general-use/linkedin.avif"
                  />
                </span>
              </ToyotaButton>
            </CtaButton>
            <CtaButton cta={{ action: 'url', url: hh.url }}>
              <ToyotaButton
                type="button"
                ariaLabel="HeadHunter page"
                className="text-[15px]"
              >
                <span className="flex items-center gap-2">
                  <span dangerouslySetInnerHTML={{ __html: hh.text }} />
                  <CustomImage
                    StaticIImage
                    className="size-[23px]"
                    src="/general-use/hh.avif"
                  />
                </span>
              </ToyotaButton>
            </CtaButton>
          </div>
        </div>
      </div>
    </ContactFooterSection>
  );
}
