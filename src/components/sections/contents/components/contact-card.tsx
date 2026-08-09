import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';
import { Fragment } from 'react';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';

export type ContactCardItem = {
  image: string;
  title: string;
  icons: string[];
  description: string;
  cta: CtaData;
};

export function Card({ data }: { data: ContactCardItem }) {
  return (
    <div className="flex h-full flex-col gap-2 bg-white shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] xl:shadow-[0.93px_16.66px_26.09px_0_rgba(56,56,56,0.17)]">
      <div className="aspect-392/160 w-full shrink-0 xl:aspect-464/190">
        <CustomImage src={data.image} />
      </div>
      <ToyotaBox className="flex-1 p-6.25! shadow-none! xl:px-13! xl:pt-5! xl:pb-7.5! [&_.belt]:h-1.5 xl:[&_.belt]:h-1.75">
        <div className="flex h-full flex-col justify-between">
          <div>
            <div
              className="text-[26px] xl:text-[28px]"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            <div className="relative my-7 flex items-center justify-between xl:my-9">
              {data.icons.map((src, idx) => (
                <Fragment key={idx}>
                  <CustomImage
                    src={src}
                    className="size-15 *:object-contain xl:size-16.25"
                  />
                  <div className="top-1/2 h-10 w-px -translate-x-1/2 bg-black/60 last:hidden xl:h-11.25" />
                </Fragment>
              ))}
            </div>
            <div
              className="paragraph text-justify md:*:text-[16px]!"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          </div>
          {data.cta && (
            <div className="mx-auto mt-7 w-full max-w-61.5 xl:mt-8">
              <CtaButton cta={data.cta}>
                <ToyotaButton
                  variant="outline"
                  text={data.cta.text ?? ''}
                  className="w-full max-w-61.5 min-w-auto! text-[16px]!"
                />
              </CtaButton>
            </div>
          )}
        </div>
      </ToyotaBox>
    </div>
  );
}
