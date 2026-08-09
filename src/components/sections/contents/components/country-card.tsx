import { Separator } from '@/components/ui/separator';
import { ExternalLink } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import { Fragment } from 'react';
import CtaButton, { CtaData } from '../../components/cta-button';

export type CountryCardData = {
  title: string;
  description: string;
  banner: string;
  image: string;
  mobileImage: string;
  cta: CtaData;
  information: (string | number)[][];
};

export default function CountryCard({
  title,
  description,
  banner,
  image,
  mobileImage,
  cta,
  information,
}: CountryCardData) {
  return (
    <div className="group mx-auto w-full! max-w-112.5 lg:max-w-max">
      <div className="flex flex-col gap-0">
        <div className="relative">
          <CustomImage
            src={banner}
            alt="banner background"
            className="h-16 w-full"
          />

          <CtaButton
            cta={cta}
            className="absolute top-1/2 left-1/2 z-10 w-fit -translate-x-1/2 -translate-y-1/2 hover:border-transparent! lg:hidden"
          >
            <ToyotaButton
              variant="outline"
              applyPrimaryEffectsOnActives
              text={cta.text}
              className="border-white! text-[16px]! font-light! text-white!"
            />
          </CtaButton>

          <h2
            dangerouslySetInnerHTML={{ __html: title }}
            className="absolute top-0 left-0 hidden size-full items-center justify-center pb-1.5 text-3xl text-white lg:flex"
          />
        </div>
        <div className="relative -mt-0.5 overflow-hidden">
          <CustomImage
            src={image}
            mobileSrc={mobileImage}
            alt="car background"
            className="aspect-video size-full! object-cover object-center lg:hidden"
          />

          <CustomImage
            src={image}
            mobileSrc={mobileImage}
            alt="car background"
            className="hidden aspect-5/6 size-full! object-cover object-center transition duration-500 group-hover:scale-105 group-hover:grayscale-0 md:grayscale-100 lg:block"
          />

          <div className="absolute top-0 right-0 hidden h-1.5 w-1/2 bg-primary transition duration-300 group-hover:opacity-100 md:block md:opacity-0 lg:flex" />

          <div className="absolute bottom-0 h-[50%] w-full bg-linear-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 lg:bottom-5">
            <div className="flex items-center gap-2">
              {information.map((data, index) => (
                <Fragment key={String(data[0]) + index}>
                  <div className="flex flex-col items-center text-white lg:gap-1">
                    <div
                      className="text-3xl font-light lg:text-[34px]"
                      dangerouslySetInnerHTML={{ __html: String(data[1]) }}
                    />
                    <div
                      className="text-sm font-light lg:text-base xl:text-[20px]"
                      dangerouslySetInnerHTML={{ __html: String(data[0]) }}
                    />
                  </div>
                  <div className="h-8 w-px shrink-0 -translate-y-0.5 bg-white last:hidden lg:-translate-y-3" />
                </Fragment>
              ))}
            </div>
            <CtaButton cta={cta} className="hidden lg:block">
              <ToyotaButton
                variant="outline"
                className="border-white! text-white"
              >
                <div className="flex items-center gap-4 text-[16px]! font-normal text-white!">
                  <div
                    className="relative z-10"
                    dangerouslySetInnerHTML={{ __html: cta.text ?? '' }}
                  />
                  <ExternalLink className="relative z-10" size={16} />
                </div>
              </ToyotaButton>
            </CtaButton>
          </div>
        </div>
      </div>
      <Separator className="mt-2 mb-3 bg-black" />
      <div
        className="paragraph"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </div>
  );
}
