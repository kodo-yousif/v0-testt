import BannerCarousel from '@/components/general/banner-carousel';
import SectionHeading from '@/components/general/section-heading';
import { EmblaOptionsType } from 'embla-carousel';
import ExpandingHorizonsSlide from './components/expanding-horizons-slide';
import ToyotaBox from '@/components/general/toyota-box';
import CustomImage from '@/components/general/custom-image';
import { getTranslations } from 'next-intl/server';
import { SectionBaseProps } from '@/types/section';

type Stat = {
  icon: string;
  title: string;
};

export type ExpandingHorizonsProps = SectionBaseProps & {
  title: string;
  subtitle: string;
  description: string;
  foregroundImage: string;
  backgrounds: string[];
  stats: Stat[];
};

const OPTIONS: EmblaOptionsType = {
  loop: true,
  duration: 50,
  align: 'center',
  containScroll: false,
};

export default async function ExpandingHorizons({
  id,
  title,
  subtitle,
  description,
  foregroundImage,
  backgrounds,
  stats,
}: ExpandingHorizonsProps) {
  const t = await getTranslations('Static');

  const countries = [t('Uzbekistan'), t('Tajikistan'), t('Turkmenistan')];

  return (
    <section id={id}>
      <SectionHeading classNames="container" title={title} />
      <div className="pointer-events-none relative aspect-video w-full select-none md:aspect-20/9">
        <CustomImage
          src={foregroundImage}
          alt="slide image"
          priority
          fetchPriority="high"
          className="absolute top-0 left-0 z-10 size-full"
        />
        <BannerCarousel
          delay={5000}
          opts={OPTIONS}
          items={backgrounds}
          Render={ExpandingHorizonsSlide}
        />
      </div>
      <div className="standard-padding container mt-[30px] flex w-full flex-col md:mt-10">
        <div className="flex justify-between gap-3 font-semibold">
          <h2
            className="toyota-book text-[18px] uppercase md:text-[34px]"
            dangerouslySetInnerHTML={{ __html: subtitle }}
          />
          <div className="flex shrink-0 gap-[7px] lg:hidden">
            {countries.map(name => (
              <CustomImage
                StaticIImage
                key={name}
                alt={`${name} flag`}
                src={`/general-use/${name.toLocaleLowerCase()}-flag.avif`}
                className="relative! h-[24.5px] w-[37px]! md:h-10! md:w-15!"
              />
            ))}
          </div>
        </div>
        <div className="flex gap-5">
          <div
            className="paragraph mt-3 text-justify"
            dangerouslySetInnerHTML={{ __html: description }}
          />
          <ToyotaBox className="hidden shrink-0 lg:block">
            <div className="h-full flex-col items-center justify-center px-[25px] py-[22px]">
              <div className="flex gap-[30px]">
                {countries.map(name => (
                  <div key={name} className="flex-col">
                    <CustomImage
                      StaticIImage
                      key={name}
                      alt={`${name} flag`}
                      className="relative! h-14! w-[85px]!"
                      src={`/general-use/${name.toLocaleLowerCase()}-flag.avif`}
                    />
                    <div
                      className="mt-1 w-full text-center text-[9px] font-light"
                      dangerouslySetInnerHTML={{ __html: name }}
                    />
                  </div>
                ))}
              </div>
              <div
                className="mt-2 w-full text-center text-[24px] font-light"
                dangerouslySetInnerHTML={{ __html: t('Countries of presence') }}
              />
            </div>
          </ToyotaBox>
        </div>
        <div className="mx-auto mt-8 grid w-full grid-cols-2 gap-3 xl:mt-4 xl:flex xl:gap-5">
          {stats.map((stat, idx) => (
            <ToyotaBox className="xl:flex-1" key={idx}>
              <div className="flex h-full items-center gap-3 p-5 md:gap-10 xl:justify-start xl:pl-7!">
                <CustomImage
                  key={idx}
                  src={stat.icon}
                  alt="item image"
                  className="relative! aspect-square h-auto! w-[45px]! shrink-0 *:object-contain md:w-20!"
                />
                <div
                  className="text-[14px] font-light md:text-[24px]"
                  dangerouslySetInnerHTML={{ __html: stat.title }}
                />
              </div>
            </ToyotaBox>
          ))}
        </div>
      </div>
    </section>
  );
}
