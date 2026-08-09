import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';

export type ImageOverlayTextProps = SectionBaseProps & {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  mobileImage: string;
};

export default function ImageOverlayText({
  id,
  title,
  subtitle,
  description,
  image,
  mobileImage,
}: ImageOverlayTextProps) {
  return (
    <section id={id} className="-mb-12 md:-mb-20">
      <SectionHeading centered title={title} />
      <div className="relative mt-10 md:mt-6">
        <CustomImage
          src={image}
          mobileSrc={mobileImage}
          className="w-full *:aspect-440/419 md:*:aspect-1920/889"
        />
        <div className="standard-padding absolute top-0 left-0 flex w-full flex-col items-center text-white">
          <h2
            className="mt-4 text-center text-[24px] font-light uppercase lg:mt-14 lg:w-[80%] lg:text-[30px] 2xl:text-[46px]"
            dangerouslySetInnerHTML={{ __html: subtitle }}
          />
          <h2
            className="mt-14 hidden w-[70%] text-center text-[18px]! font-light lg:block 2xl:mt-20 2xl:w-[55%] 2xl:text-[24px]!"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </div>
      </div>
      <div className="standard-padding container">
        <h2
          className="mt-5 text-justify text-[14px]! font-light md:text-[18px]! lg:hidden"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
    </section>
  );
}
