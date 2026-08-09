import { ArrowDownToLine } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';
import {
  SOCIAL_BRAND_FILLS,
  SOCIAL_ICONS,
} from '@/components/icons/social-icons';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';

type BrochureTag = {
  label: string;
  url: string;
};

type BrochureSocialLink = {
  /** One of the `SOCIAL_ICONS` keys: facebook | linkedin | telegram | instagram | whatsapp. */
  platform: string;
  /** Network name — also the link's accessible name. */
  label: string;
  url: string;
};

export type BrochureDownloadProps = SectionBaseProps & {
  /** HTML allowed — `<br />` carries the designed line break. Rendered uppercase. */
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** `w/h` of the image asset — reserves its box before it loads. */
  imageAspectRatio: string;
  tags: BrochureTag[];
  cta: CtaData;
  socials: BrochureSocialLink[];
};

export default function BrochureDownload({
  id,
  title,
  description,
  image,
  imageAlt,
  imageAspectRatio,
  tags,
  cta,
  socials,
}: BrochureDownloadProps) {
  return (
    <section
      id={id}
      className="standard-padding container mx-auto flex flex-col gap-2 md:flex-row md:items-center md:gap-[7.5%]"
    >
      <CustomImage
        src={image}
        alt={imageAlt}
        aspectRatio={imageAspectRatio}
        className="w-[78%] shrink-0 self-center md:w-[44.5%] md:self-auto [&_img]:object-contain!"
      />

      {/* the design's card is the brand box — white, soft drop shadow, red belt
          riding the right half of the top edge */}
      <ToyotaBox className="flex-1 px-7 pt-9 pb-7 md:px-10 md:pt-11 md:pb-10 lg:px-13 lg:pt-[46px] lg:pb-11 xl:px-21 xl:pt-[70px] xl:pb-16">
        <h2
          dangerouslySetInnerHTML={{ __html: title }}
          className="text-[18px] leading-[130%] font-light tracking-[0.02em] text-[#1A1A1A] uppercase md:text-[21px] md:leading-normal lg:text-[25px] xl:text-[31px]"
        />

        <span
          aria-hidden
          className="mt-4 block h-[2px] w-[110px] rounded-full bg-primary md:mt-5 md:w-40 lg:mt-[26px] lg:w-50 xl:mt-[33px] xl:h-[3px] xl:w-[258px]"
        />

        <div
          dangerouslySetInnerHTML={{ __html: description }}
          className="mt-5 max-w-[470px] text-[12px] leading-normal font-light text-[#333333] md:text-[13px] lg:mt-6 lg:text-[14px] xl:mt-[30px] xl:text-[16px] xl:leading-[145%]"
        />

        <ul className="ms-0 mt-5 grid list-none grid-cols-3 gap-[6px] md:mt-7 md:gap-2 lg:mt-9 lg:gap-3 xl:mt-[50px] xl:max-w-[542px] xl:gap-4">
          {tags.map(tag => (
            <li key={tag.label}>
              <a
                download
                href={tag.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[25px] w-full items-center justify-center gap-[5px] border border-[#D9D9D9] px-1 text-[10px] font-light whitespace-nowrap text-[#1A1A1A] transition-colors duration-300 hover:border-black active:border-black md:h-[29px] md:gap-[6px] md:text-[11px] lg:h-[34px] lg:gap-2 lg:text-[13px] xl:h-10 xl:gap-[9px] xl:text-[15px]"
              >
                <span
                  aria-hidden
                  className="size-[7px] shrink-0 rounded-full bg-primary md:size-[8px] lg:size-[10px] xl:size-[11.47px]"
                />
                <span dangerouslySetInnerHTML={{ __html: tag.label }} />
              </a>
            </li>
          ))}
        </ul>

        <CtaButton
          cta={cta}
          className="mt-4 block w-full md:mt-6 md:w-45 lg:mt-8 lg:w-[210px] xl:mt-11 xl:w-[245px]"
        >
          <ToyotaButton className="min-h-[46px] w-full min-w-0! text-[13px]! font-light! md:min-h-[42px] md:text-[14px]! lg:min-h-[46px] lg:text-[15px]! xl:min-h-[49px] xl:text-[16px]!">
            <span className="flex items-center justify-center gap-2">
              <span dangerouslySetInnerHTML={{ __html: cta.text || '' }} />
              <ArrowDownToLine
                aria-hidden
                className="size-4 shrink-0 xl:size-[18px]"
              />
            </span>
          </ToyotaButton>
        </CtaButton>

        <ul className="ms-0 mt-6 flex list-none gap-[9px] md:mt-10 md:gap-2 lg:mt-15 lg:gap-[10px] xl:mt-[98px] xl:gap-3">
          {socials.map(social => {
            const Icon = SOCIAL_ICONS[social.platform];
            if (!Icon) return null;

            return (
              <li key={social.platform}>
                <a
                  target="_blank"
                  href={social.url}
                  title={social.label}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group relative flex size-[44px] items-center justify-center border border-[#D9D9D9] hover:border-black lg:size-[48px] xl:size-[54px]"
                >
                  <Icon className="absolute size-[24px] text-black group-hover:opacity-0 lg:size-[26px] xl:size-[30px]" />

                  <Icon
                    fill={SOCIAL_BRAND_FILLS[social.platform]}
                    className="size-[24px] opacity-0 group-hover:opacity-100 lg:size-[26px] xl:size-[30px]"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </ToyotaBox>
    </section>
  );
}
