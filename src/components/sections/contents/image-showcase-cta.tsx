'use client';

import { ContactFooterSection } from '@/components/general/contact-footer';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import ActionButton from '@/components/sections/components/action-button';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';
import { useState } from 'react';

type Cta = { text: string; url: string };

export type ImageShowcaseCtaProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  ctas: Cta[];
};

export default function ImageShowcaseCta({
  id,
  title,
  description,
  image,
  mobileImage,
  ctas,
}: ImageShowcaseCtaProps) {
  const [selectedButton, setSelectedButton] = useState<number>(-1);

  return (
    <ContactFooterSection id={id}>
      <div className="absolute top-0 right-0 h-1.75 w-1/2 bg-primary md:h-[9.25px]" />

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
                    className={cn('max-w-auto! w-full!', {
                      'border-white! text-white [&:hover,&:focus,&:active]:border-transparent!':
                        selectedButton === -1
                          ? idx % 2 === 0
                          : selectedButton !== idx + 1,
                    })}
                    variant={
                      selectedButton === -1
                        ? idx % 2 === 0
                          ? 'outline'
                          : 'primary'
                        : selectedButton === idx + 1
                          ? 'primary'
                          : 'outline'
                    }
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
