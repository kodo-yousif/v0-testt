import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';

type AlternatingItem = {
  description: string;
  image: string;
  mobileImage: string;
};

export type AlternatingImageTextProps = SectionBaseProps & {
  title: string;
  items: AlternatingItem[];
};

export default function AlternatingImageText({
  id,
  title,
  items,
}: AlternatingImageTextProps) {
  return (
    <section id={id} className="container">
      <SectionHeading title={title} />
      <div className="standard-padding flex flex-col gap-6 pt-1 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-16 xl:gap-x-[77px]">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-4 md:shrink-0 md:justify-between md:odd:flex-col-reverse"
          >
            <div
              className="paragraph text-justify"
              dangerouslySetInnerHTML={{ __html: item.description }}
            />
            <CustomImage
              src={item.image}
              mobileSrc={item.mobileImage}
              alt="content image"
              className="aspect-393/197 h-auto w-full md:aspect-735/439"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
