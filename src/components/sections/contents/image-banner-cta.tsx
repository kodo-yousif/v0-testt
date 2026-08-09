'use client';

import CenteredHeading from '@/components/general/centered-heading';
import { ContactFooterSection } from '@/components/general/contact-footer';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import ActionButton from '@/components/sections/components/action-button';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';
import { useState } from 'react';

type Cta = { text: string; url: string };

export type ImageBannerCtaProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  ctas: Cta[];
};

export default function ImageBannerCta({
  id,
  title,
  description,
  image,
  mobileImage,
  ctas,
}: ImageBannerCtaProps) {
  const [selectedButton, setSelectedButton] = useState<number>(-1);

  return (
    <ContactFooterSection id={id}>
      <CenteredHeading className="absolute top-0 w-full -translate-y-1/2">
        <CustomImage
          StaticIImage
          src="/general-use/ty-icon.svg"
          className="h-auto w-17.5 md:w-20"
        />
      </CenteredHeading>

      <div>
        <CustomImage
          src={image}
          mobileSrc={mobileImage}
          className="absolute top-0 left-0 -z-20 size-full bg-slate-200"
        />

        <div className="standard-padding container pt-15 pb-[25vw] md:pt-[35px] xl:pt-20">
          <h2
            className="title toyota-book text-center text-[24px] text-white uppercase lg:text-[50px] [&_b]:font-bold! [&_strong]:font-bold!"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          <div
            className="desc mt-[19px] text-center text-sm font-light text-white! md:mt-[10px] md:text-lg lg:mt-[30px] lg:text-[22px]! [&_b]:font-bold! [&_strong]:font-bold!"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          {!!ctas.length && (
            <div className="mx-auto mt-5 flex w-fit flex-col items-stretch justify-center gap-[18.5px] md:mt-[2vw] md:flex-row md:items-center xl:mt-[4vw]">
              {ctas.map((cta, idx) => (
                <ActionButton key={idx} action="url" url={cta.url}>
                  <ToyotaButton
                    squeeze
                    type="button"
                    text={cta.text}
                    onBlur={() => setSelectedButton(-1)}
                    onMouseLeave={() => setSelectedButton(-1)}
                    onFocus={() => setSelectedButton(idx + 1)}
                    onMouseEnter={() => setSelectedButton(idx + 1)}
                    variant={
                      selectedButton === -1
                        ? idx % 2 === 0
                          ? 'outline'
                          : 'primary'
                        : selectedButton === idx + 1
                          ? 'primary'
                          : 'outline'
                    }
                    className={cn(
                      'w-full',
                      selectedButton === -1
                        ? idx % 2 === 0
                          ? 'border-white! text-white'
                          : ''
                        : selectedButton === idx + 1
                          ? ''
                          : 'border-white! text-white'
                    )}
                  />
                </ActionButton>
              ))}
            </div>
          )}
        </div>
      </div>
    </ContactFooterSection>
  );
}
