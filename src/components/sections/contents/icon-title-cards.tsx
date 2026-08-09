import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaBox from '@/components/general/toyota-box';
import { SectionBaseProps } from '@/types/section';

type IconTitleItem = {
  icon: string;
  title: string;
};

export type IconTitleCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  items: IconTitleItem[];
};

export default function IconTitleCards({
  id,
  title,
  description,
  items,
}: IconTitleCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />
      <div className="mt-10 md:mt-20">
        <div className="flex flex-wrap justify-center gap-4 md:gap-14">
          {items.map((item, idx) => (
            <ToyotaBox
              key={idx}
              className="max-w-120 flex-[1_1_100%] shadow-[0.57px_10.28px_16.11px_rgba(56,56,56,0.17)]! sm:flex-[1_1_45%] md:shadow-[0.72px_13.03px_20.41px_rgba(56,56,56,0.17)]! lg:flex-[1_1_30%] [&_.belt]:h-1 [&_.belt]:w-[43%] [&_.belt]:md:h-[6px] [&_.belt]:md:w-1/2"
            >
              <div className="flex items-center gap-5 p-7 md:flex-col md:pt-0">
                <CustomImage
                  src={item.icon}
                  className="relative w-15 shrink-0 shadow-[-3.67px_3.06px_5.63px_rgba(0,0,0,0.25)] *:aspect-square md:-mt-6 md:w-[77px] md:shadow-[-4.78px_3.98px_7.32px_rgba(0,0,0,0.25)]"
                />
                <div
                  className="text-[18px] font-light md:text-center md:text-[26px]"
                  dangerouslySetInnerHTML={{ __html: item.title }}
                />
              </div>
            </ToyotaBox>
          ))}
        </div>
      </div>
    </section>
  );
}
