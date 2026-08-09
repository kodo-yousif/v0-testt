import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaBox from '@/components/general/toyota-box';
import { SectionBaseProps } from '@/types/section';

type SimpleCard = {
  image: string;
  title: string;
  description: string;
};

export type SimpleCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  items: SimpleCard[];
};

export default function SimpleCards({
  id,
  title,
  description,
  items,
}: SimpleCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading title={title} description={description} />

      <div className="mt-5 grid grid-cols-2 gap-4 md:mt-10 md:grid-cols-3">
        {items.map((item, i) => (
          <ToyotaBox key={i}>
            <div className="flex h-full flex-col items-center justify-between pt-6 pb-2 text-center md:gap-5">
              <div className="flex shrink-0 flex-col items-center">
                <CustomImage
                  src={item.image}
                  className="h-[50px] w-auto *:object-contain sm:h-15 md:h-[70px]"
                />

                <h3
                  className="toyota-book mt-2 px-1 text-[12px] sm:text-[20px] md:text-[28px]"
                  dangerouslySetInnerHTML={{ __html: item.title }}
                />
              </div>
              <div className="flex flex-1 items-center justify-between px-2 pb-2">
                <div
                  className="paragraph hidden font-light! *:text-center! *:text-[14px]! md:block"
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />
              </div>
            </div>
          </ToyotaBox>
        ))}
      </div>
    </section>
  );
}
