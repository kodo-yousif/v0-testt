import CustomImage from '@/components/general/custom-image';
import { SectionBaseProps } from '@/types/section';

export type SideImageTextProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  /** Localized alt for the image — omit only when the image is decorative. */
  imageAlt?: string;
};

export default function SideImageText({
  id,
  title,
  description,
  image,
  mobileImage,
  imageAlt = '',
}: SideImageTextProps) {
  return (
    <section
      id={id}
      className="standard-padding container flex flex-col gap-5 md:flex-row-reverse md:gap-20"
    >
      <CustomImage
        src={image}
        alt={imageAlt}
        mobileSrc={mobileImage}
        className="aspect-square w-full shrink-0 md:w-[45%] [&_img]:aspect-square! [&_img]:object-contain!"
      />
      <div className="flex flex-1 flex-col justify-center gap-10 md:gap-16">
        <h3
          className="text-[26px] font-light md:text-[45px] lg:text-[56px]"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <div
          className="paragraph"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
    </section>
  );
}
