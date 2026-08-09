import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import { SectionBaseProps } from '@/types/section';

type IconItem = {
  icon: string;
  title: string;
};

export type IconListImageProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  items: IconItem[];
};

export default function IconListImage({
  id,
  title,
  description,
  image,
  items,
}: IconListImageProps) {
  return (
    <section id={id} className="standard-padding container mx-auto">
      <div className="flex flex-col md:flex-row md:gap-6">
        <div className="hidden min-h-full flex-1 flex-col justify-between gap-4 md:flex">
          <h1
            className="text-[20px] font-light uppercase lg:text-[33px]"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <div
            className="paragraph"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          <div className="flex gap-[30px]">
            {items.map((item, idx) => (
              <ToyotaBox
                key={idx}
                className="w-[80%] max-w-[250px] p-2 pt-6! sm:w-[55%]"
              >
                <div className="flex flex-col items-center gap-3">
                  <CustomImage
                    src={item.icon}
                    className="aspect-74/42 h-[42px] w-auto shrink-0 *:max-h-[42px]"
                  />
                  <div
                    className="text-[18.5px]! font-light text-black!"
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                </div>
              </ToyotaBox>
            ))}
          </div>
        </div>
        <div className="mx-auto w-[85%] shrink-0 sm:w-[70%] md:w-[40%]">
          <CustomImage
            src={image}
            className="mx-auto h-auto w-full *:aspect-724.5/464.5"
          />
        </div>
        <div className="mt-[50px] flex flex-col gap-[50px] text-center md:hidden">
          <h1
            className="text-[26px] font-light uppercase"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <div className="flex flex-col items-center gap-4">
            {items.map((item, idx) => (
              <ToyotaBox className="w-[80%] p-6 sm:w-[55%]" key={idx}>
                <div className="flex flex-col items-center gap-3">
                  <CustomImage
                    src={item.icon}
                    className="aspect-74/42 h-[54px] w-auto shrink-0 *:max-h-[54px]"
                  />
                  <div
                    className="text-[16px]! font-light text-black!"
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                </div>
              </ToyotaBox>
            ))}
          </div>
          <div
            className="paragraph"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </div>
      </div>
    </section>
  );
}
