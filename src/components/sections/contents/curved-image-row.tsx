import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';

const getOffsetByIndex = (index: number, total: number) =>
  index < total / 2 ? index + 1 : total - index;

type CurvedItem = {
  image: string;
  icon: string;
  title: string;
};

export type CurvedImageRowProps = SectionBaseProps & {
  title: string;
  description: string;
  items: CurvedItem[];
};

export default function CurvedImageRow({
  id,
  title,
  description,
  items,
}: CurvedImageRowProps) {
  return (
    <section id={id}>
      <SectionHeading
        centered
        title={title}
        classNames="[&_.title]:text-center"
        descriptionElement={
          <div
            dangerouslySetInnerHTML={{ __html: description }}
            className="paragraph paragraph mx-auto mt-5 hidden *:text-center! sm:w-[70%] md:mt-[30px] md:block md:w-[50%]"
          />
        }
      />
      <div className="mt-[-2%] hidden md:flex">
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              paddingTop: `${getOffsetByIndex(index, items.length) * 2.5}%`,
            }}
            className="flex flex-1 shrink-0 flex-col items-center"
          >
            <div className="w-full shadow-[-5.55px_10.18px_11.29px_rgba(0,0,0,0.25)]">
              <CustomImage
                src={item.image}
                className="relative z-10 aspect-video w-full"
              />
            </div>

            <div className="mt-10 flex flex-col items-center">
              <CustomImage
                src={item.icon}
                className="aspect-square size-[70px] md:size-[5vw] 2xl:size-[100px]"
              />
              <div
                className="mt-1 font-[#464646] text-[17px]! lg:text-[22px]!"
                dangerouslySetInnerHTML={{ __html: item.title }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="standard-padding mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:hidden">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col">
            <div className="flex items-end justify-start gap-2">
              <CustomImage src={item.icon} className="aspect-square w-[50px]" />
              <div
                className="font-[#464646] text-[14px]"
                dangerouslySetInnerHTML={{ __html: item.title }}
              />
            </div>

            <div className="mt-3 w-full">
              <CustomImage
                src={item.image}
                className="aspect-video w-full shadow-[-2.69px_4.92px_5.46px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>
        ))}
        <div className="flex items-end pb-[10%] sm:pb-[20%]">
          <div
            className="paragraph text-[#1e1e1e] *:text-center! *:text-[14px]!"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </div>
      </div>
    </section>
  );
}
