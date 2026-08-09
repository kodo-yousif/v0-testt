import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaBox from '@/components/general/toyota-box';
import { SectionBaseProps } from '@/types/section';

type QuoteCard = {
  title: string;
  description: string;
};

export type QuoteCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  items: QuoteCard[];
};

export default function QuoteCards({
  id,
  title,
  description,
  items,
}: QuoteCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <div className="relative gap-10 ps-8 pt-5 md:flex md:items-center">
        <div className="absolute top-0 left-0 w-45 rotate-180 opacity-8 invert md:relative md:opacity-15">
          <CustomImage StaticIImage src="/general-use/quotation.avif" />
        </div>
        <div
          className="paragraph text-justify!"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
      <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-1">
        {items.map((item, index) => (
          <ToyotaBox key={index}>
            <div className="flex h-full flex-col justify-between p-4 md:p-6 md:pb-4! xl:p-7">
              <h6
                className="*:text-[14px] *:font-light *:md:text-[20px] *:lg:text-[24px] *:xl:text-[28px]"
                dangerouslySetInnerHTML={{ __html: item.title }}
              />

              <div
                className="mt-4 md:mt-6 [&_.ql-ui]:hidden [&_li]:mb-2 [&_li]:list-item [&_li]:list-outside [&_li]:text-[12px] [&_li]:font-light [&_li]:md:text-[14px] lg:[&_li]:list-inside [&_ol]:list-disc [&_ul]:list-disc"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          </ToyotaBox>
        ))}
      </div>
    </section>
  );
}
