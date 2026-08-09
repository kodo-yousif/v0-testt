import ActionButton from '@/components/sections/components/action-button';
import CustomImage from '@/components/general/custom-image';
import { SectionBaseProps } from '@/types/section';

import './floating-hero.css';

export type FloatingHeroProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  cta: { text: string; url: string };
};

export default function FloatingHero({
  id,
  title,
  description,
  image,
  mobileImage,
  cta,
}: FloatingHeroProps) {
  return (
    <section id={id} className="mt-20 md:mt-36">
      <div className="relative aspect-440/800 md:aspect-1920/900">
        <div className="absolute top-10 left-0 flex size-full items-end justify-center">
          <div className="size-full xl:max-w-[80%]">
            <CustomImage
              priority
              src={image}
              mobileSrc={mobileImage}
              fetchPriority="high"
              className="floating-island size-full duration-0! md:*:object-contain"
            />
          </div>
        </div>
        <div className="standard-padding absolute top-0 left-0 z-10 size-full">
          <h1
            className="banner-heading-style-1 hidden md:block"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <h2 className="relative mt-20 text-[36px] font-light text-[#1e1e1e] md:hidden">
            <div className="flex items-center gap-4">
              <div
                className="shrink-0 uppercase"
                dangerouslySetInnerHTML={{ __html: title.split(' ')[0] || '' }}
              />

              <div className="relative h-[2px] flex-1 bg-linear-to-l from-transparent to-[#8b8a8b]">
                <div className="absolute top-1/2 h-0 w-0 -translate-y-1/2 rotate-90 border-r-4 border-b-8 border-l-4 border-r-transparent border-b-[#8b8a8b] border-l-transparent" />
              </div>
            </div>
            <div
              className="w-full uppercase"
              dangerouslySetInnerHTML={{
                __html: title.split(' ').slice(1).join(' ') || '',
              }}
            />
          </h2>
          <div
            className="banner-description-style-1 mx-auto font-light lg:max-w-[40%]"
            dangerouslySetInnerHTML={{ __html: description }}
          />
          <div className="mx-auto mt-14 hidden justify-center xl:flex">
            <ActionButton action="url" url={cta.url} text={cta.text} />
          </div>
        </div>
      </div>
    </section>
  );
}
